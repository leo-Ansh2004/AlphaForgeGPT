import json
from pathlib import Path

import pytest
from pydantic import ValidationError

from app.domain.strategy_intelligence import (
    ConditionGroup,
    StrategyBlueprint,
    validate_blueprint,
)
from app.domain.strategy_intelligence.signal_registry import SIGNAL_REGISTRY

FIXTURE_DIRECTORY = Path(__file__).parents[1] / "fixtures" / "strategy_blueprints"


def fixture_text(name: str) -> str:
    return (FIXTURE_DIRECTORY / name).read_text(encoding="utf-8")


def fixture_payload(name: str) -> dict[str, object]:
    return json.loads(fixture_text(name))


def parse_payload(payload: dict[str, object]) -> StrategyBlueprint:
    return StrategyBlueprint.model_validate_json(json.dumps(payload))


@pytest.mark.parametrize(
    "fixture_name", ["valid_momentum.json", "valid_mean_reversion.json"]
)
def test_valid_blueprint_parsing(fixture_name: str) -> None:
    blueprint = StrategyBlueprint.model_validate_json(fixture_text(fixture_name))

    assert validate_blueprint(blueprint).is_valid
    assert blueprint.metadata.blueprint_version == "1.0.0"
    assert blueprint.trading_universe.asset_class.value == "equities"


def test_unregistered_indicator_is_rejected() -> None:
    with pytest.raises(ValidationError, match="unregistered technical signal"):
        StrategyBlueprint.model_validate_json(
            fixture_text("invalid_unregistered_signal.json")
        )


def test_duplicate_signal_ids_are_rejected() -> None:
    payload = fixture_payload("valid_momentum.json")
    signals = payload["signal_definitions"]
    assert isinstance(signals, list)
    signals[1]["signal_id"] = signals[0]["signal_id"]

    with pytest.raises(ValidationError, match="signal IDs must be unique"):
        parse_payload(payload)


def test_missing_signal_reference_is_reported_as_error() -> None:
    blueprint = StrategyBlueprint.model_validate_json(
        fixture_text("invalid_missing_signal_reference.json")
    )

    report = validate_blueprint(blueprint)

    assert not report.is_valid
    assert [error.code for error in report.errors] == ["missing_signal_reference"]
    assert report.errors[0].severity == "error"


def test_invalid_signal_parameters_are_rejected() -> None:
    payload = fixture_payload("valid_momentum.json")
    signals = payload["signal_definitions"]
    assert isinstance(signals, list)
    signals[0]["parameters"] = {"period": 1}

    with pytest.raises(ValidationError, match="must be at least 2"):
        parse_payload(payload)


def test_contradictory_universe_selectors_are_rejected() -> None:
    payload = fixture_payload("valid_momentum.json")
    universe = payload["trading_universe"]
    assert isinstance(universe, dict)
    universe["explicit_symbols"] = ["AAPL"]

    with pytest.raises(ValidationError, match="mutually exclusive"):
        parse_payload(payload)


def test_nested_condition_groups_are_parsed_and_validated() -> None:
    blueprint = StrategyBlueprint.model_validate_json(
        fixture_text("valid_mean_reversion.json")
    )

    nested_group = blueprint.entry_rules.conditions[1]

    assert isinstance(nested_group, ConditionGroup)
    assert len(nested_group.conditions) == 2
    assert validate_blueprint(blueprint).is_valid


@pytest.mark.parametrize(
    ("field", "value"),
    [
        ("maximum_position_weight", 1.01),
        ("cash_buffer", -0.01),
        ("gross_exposure", 5.01),
        ("net_exposure", -5.01),
    ],
)
def test_portfolio_boundaries_are_enforced(field: str, value: float) -> None:
    payload = fixture_payload("valid_momentum.json")
    portfolio = payload["portfolio_rules"]
    assert isinstance(portfolio, dict)
    portfolio[field] = value

    with pytest.raises(ValidationError):
        parse_payload(payload)


def test_risk_percentage_boundary_is_enforced() -> None:
    payload = fixture_payload("valid_momentum.json")
    risk = payload["risk_rules"]
    assert isinstance(risk, dict)
    risk["stop_loss"] = 1.01

    with pytest.raises(ValidationError):
        parse_payload(payload)


@pytest.mark.parametrize(
    "field",
    ["commission_basis_points", "slippage_basis_points", "minimum_trade_value"],
)
def test_negative_execution_costs_are_rejected(field: str) -> None:
    payload = fixture_payload("valid_momentum.json")
    execution = payload["execution_rules"]
    assert isinstance(execution, dict)
    execution[field] = -0.01

    with pytest.raises(ValidationError):
        parse_payload(payload)


def test_warning_blueprint_returns_all_requested_warning_categories() -> None:
    blueprint = StrategyBlueprint.model_validate_json(
        fixture_text("valid_with_warnings.json")
    )

    report = validate_blueprint(blueprint)
    warning_codes = {warning.code for warning in report.warnings}

    assert report.is_valid
    assert not report.errors
    assert warning_codes == {
        "zero_signal_delay",
        "zero_transaction_costs",
        "excessive_position_concentration",
        "very_small_universe",
        "absent_liquidity_constraints",
        "unusually_short_indicator_period",
        "excessive_gross_exposure",
    }


def test_serialization_round_trip_is_lossless() -> None:
    blueprint = StrategyBlueprint.model_validate_json(
        fixture_text("valid_momentum.json")
    )

    reparsed = StrategyBlueprint.model_validate_json(blueprint.model_dump_json())

    assert reparsed == blueprint
    assert reparsed.model_dump(mode="json") == blueprint.model_dump(mode="json")


def test_registry_contains_all_initial_technical_signals() -> None:
    assert set(SIGNAL_REGISTRY) == {
        "sma",
        "ema",
        "rsi",
        "macd",
        "atr",
        "bollinger_bands",
        "momentum",
        "rate_of_change",
        "historical_volatility",
        "volume_sma",
        "on_balance_volume",
        "z_score",
        "price_to_sma_distance",
        "beta",
        "relative_strength",
    }
