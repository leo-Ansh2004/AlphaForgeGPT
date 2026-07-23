# Strategy Intelligence Core

## Purpose

The Strategy Intelligence Core owns the deterministic contract that connects strategy planning, the visual Strategy Lab, signal construction, Blueprint compilation, backtesting, risk analysis, and reporting. Phase 1A implements only the versioned **Strategy Blueprint** models, the technical signal allow-list, and validation diagnostics.

The domain package is located at `apps/api/app/domain/strategy_intelligence`. It has no dependency on FastAPI, persistence, market data, model providers, or a backtesting implementation.

## Phase 1A boundaries

Phase 1A provides:

- strict, frozen Pydantic models with unknown fields rejected;
- a versioned top-level Strategy Blueprint;
- typed, recursively nested condition groups;
- deterministic signal registration and parameter validation;
- structural, boundary, relationship, and cross-reference validation;
- structured errors and research-quality warnings;
- JSON fixtures suitable for downstream contract tests.

It does not parse natural language, call an LLM, calculate indicators, compile strategies, retrieve data, run backtests, persist records, expose API routes, or change the frontend.

## Module boundaries

| Module | Responsibility |
| --- | --- |
| `enums.py` | Stable serialized vocabulary |
| `signals.py` | Signal declarations used by a Blueprint |
| `conditions.py` | Discriminated leaf conditions and recursive groups |
| `portfolio.py` | Portfolio construction and exposure constraints |
| `risk.py` | Optional position and portfolio risk controls |
| `execution.py` | Bar, rebalance, delay, cost, and trade assumptions |
| `blueprint.py` | Metadata, universe, and top-level contract |
| `signal_registry.py` | Immutable technical-signal allow-list and parameter rules |
| `validation.py` | Cross-reference errors and deterministic warnings |

## Validation lifecycle

Consumers first parse untrusted JSON with `StrategyBlueprint.model_validate_json`. Parsing rejects unknown fields, wrong types, unsupported enum values, unsupported signals, invalid signal parameters, contradictory universe selectors, duplicate signal IDs, empty condition groups, invalid percentages, inconsistent exposures, and negative costs.

Consumers then call `validate_blueprint`. A report with `is_valid=false` must prevent the Blueprint from reaching compilation or execution. Warnings do not make a Blueprint invalid, but must remain visible for human review and in future experiment provenance.

This separation lets interfaces display missing signal references as structured diagnostics while still preventing an invalid Blueprint from progressing.

## Safety and evolution

Blueprints are declarative data. They must never be interpreted with `eval()` or `exec()`. Future schema changes should preserve explicit version handling and should not silently reinterpret an older Blueprint. Registry changes must be deliberate, tested, and documented because signal meaning and parameter semantics are part of experiment provenance.
