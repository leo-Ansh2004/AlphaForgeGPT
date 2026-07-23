"""Cross-section validation and research-quality warnings for Blueprints."""

from collections.abc import Iterable
from typing import Literal

from pydantic import BaseModel, ConfigDict

from app.domain.strategy_intelligence.blueprint import StrategyBlueprint
from app.domain.strategy_intelligence.conditions import (
    Condition,
    ConditionGroup,
    HoldingPeriodCondition,
    SignalComparisonCondition,
    SignalValueCondition,
)
from app.domain.strategy_intelligence.enums import PositionMode


class BlueprintValidationIssue(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True, strict=True)

    code: str
    message: str
    path: str
    severity: Literal["error", "warning"]


class BlueprintValidationReport(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True, strict=True)

    is_valid: bool
    errors: tuple[BlueprintValidationIssue, ...] = ()
    warnings: tuple[BlueprintValidationIssue, ...] = ()


def _walk_conditions(group: ConditionGroup) -> Iterable[Condition]:
    for condition in group.conditions:
        yield condition
        if isinstance(condition, ConditionGroup):
            yield from _walk_conditions(condition)


def _referenced_signal_ids(condition: Condition) -> tuple[str, ...]:
    if isinstance(condition, SignalValueCondition):
        return (condition.signal_id,)
    if isinstance(condition, SignalComparisonCondition):
        return (condition.left_signal_id, condition.right_signal_id)
    if isinstance(condition, (HoldingPeriodCondition, ConditionGroup)):
        return ()
    return ()


def _issue(
    code: str, message: str, path: str, severity: Literal["error", "warning"]
) -> BlueprintValidationIssue:
    return BlueprintValidationIssue(
        code=code, message=message, path=path, severity=severity
    )


def validate_blueprint(blueprint: StrategyBlueprint) -> BlueprintValidationReport:
    """Validate references and flag deterministic research-risk assumptions."""
    errors: list[BlueprintValidationIssue] = []
    warnings: list[BlueprintValidationIssue] = []
    known_signal_ids = {signal.signal_id for signal in blueprint.signal_definitions}

    for rule_name, group in (
        ("entry_rules", blueprint.entry_rules),
        ("exit_rules", blueprint.exit_rules),
    ):
        for position, condition in enumerate(_walk_conditions(group)):
            for signal_id in _referenced_signal_ids(condition):
                if signal_id not in known_signal_ids:
                    errors.append(
                        _issue(
                            "missing_signal_reference",
                            f"Condition references undefined signal ID '{signal_id}'.",
                            f"{rule_name}.conditions[{position}]",
                            "error",
                        )
                    )

    portfolio = blueprint.portfolio_rules
    universe = blueprint.trading_universe
    execution = blueprint.execution_rules

    if (
        universe.position_mode == PositionMode.LONG_ONLY
        and portfolio.net_exposure < 0.0
    ):
        errors.append(
            _issue(
                "long_only_negative_exposure",
                "A long-only universe cannot have negative net exposure.",
                "portfolio_rules.net_exposure",
                "error",
            )
        )

    if execution.signal_delay_bars == 0:
        warnings.append(
            _issue(
                "zero_signal_delay",
                "Zero signal delay can introduce look-ahead bias unless bar timing "
                "is modeled explicitly.",
                "execution_rules.signal_delay_bars",
                "warning",
            )
        )
    if (
        execution.commission_basis_points == 0.0
        and execution.slippage_basis_points == 0.0
    ):
        warnings.append(
            _issue(
                "zero_transaction_costs",
                "Commission and slippage are both zero, which may overstate performance.",
                "execution_rules",
                "warning",
            )
        )
    if portfolio.maximum_position_weight > 0.20:
        warnings.append(
            _issue(
                "excessive_position_concentration",
                "Maximum position weight exceeds 20%.",
                "portfolio_rules.maximum_position_weight",
                "warning",
            )
        )
    if universe.explicit_symbols and len(universe.explicit_symbols) < 10:
        warnings.append(
            _issue(
                "very_small_universe",
                "The explicit universe contains fewer than 10 symbols.",
                "trading_universe.explicit_symbols",
                "warning",
            )
        )
    if (
        universe.minimum_price is None
        and universe.minimum_average_daily_volume is None
    ):
        warnings.append(
            _issue(
                "absent_liquidity_constraints",
                "No minimum price or average daily volume constraint is defined.",
                "trading_universe",
                "warning",
            )
        )
    for index, signal in enumerate(blueprint.signal_definitions):
        for parameter_name, value in signal.parameters.items():
            if (
                isinstance(value, int)
                and not isinstance(value, bool)
                and "period" in parameter_name
                and value < 5
            ):
                warnings.append(
                    _issue(
                        "unusually_short_indicator_period",
                        f"Signal '{signal.signal_id}' uses {parameter_name}={value}.",
                        f"signal_definitions[{index}].parameters.{parameter_name}",
                        "warning",
                    )
                )
    if portfolio.gross_exposure > 1.5:
        warnings.append(
            _issue(
                "excessive_gross_exposure",
                "Gross exposure exceeds 150%.",
                "portfolio_rules.gross_exposure",
                "warning",
            )
        )

    return BlueprintValidationReport(
        is_valid=not errors,
        errors=tuple(errors),
        warnings=tuple(warnings),
    )
