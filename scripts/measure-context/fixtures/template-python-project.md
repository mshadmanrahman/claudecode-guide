# CLAUDE.md

## Project Overview

Python 3.12+ project. Uses `uv` for dependency management and virtual environments.
All dependencies declared in `pyproject.toml`.

Directory layout:
- `src/` - Application source code (importable package)
- `tests/` - Test files mirroring src/ structure
- `scripts/` - CLI scripts and one-off utilities
- `pyproject.toml` - Project metadata, dependencies, tool config

## Build and Run Commands

```bash
uv sync                # Install dependencies into .venv
uv run python -m src.main  # Run the application
uv run pytest          # Run all tests
uv run pytest -x       # Stop on first failure
uv run mypy src/       # Type check source code
uv run ruff check .    # Lint
uv run ruff format .   # Format
```

If using Poetry instead of uv:
```bash
poetry install
poetry run pytest
poetry run mypy src/
```

## Code Style

- Follow PEP 8. Use Ruff for linting and formatting (configured in pyproject.toml).
- Type hints on all public functions and methods. No untyped public APIs.
- Use `from __future__ import annotations` at the top of every module for modern syntax.
- Prefer dataclasses or Pydantic models over plain dicts for structured data.
- No bare `except:`. Always catch specific exceptions. At minimum: `except Exception as e:`.
- Prefer returning new values over mutating arguments. Functions should be pure when possible.
- Docstrings on all public classes and functions. Use Google-style format.

```python
def calculate_total(items: list[LineItem], tax_rate: float) -> Money:
    """Calculate the total cost including tax.

    Args:
        items: Line items to sum.
        tax_rate: Tax rate as a decimal (0.08 for 8%).

    Returns:
        Total cost with tax applied.
    """
```

## Testing

pytest with fixtures. Test files mirror the source structure:
