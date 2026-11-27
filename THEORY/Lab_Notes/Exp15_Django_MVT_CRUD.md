# Theory — Experiment 15: Django MVT Architecture & CRUD

## Model–View–Template (MVT) Pattern
- **Model (`models.py`):** Defines database schema via Django ORM (`Task`) and evolves via `makemigrations` / `migrate`.
- **View (`views.py`):** Handles HTTP requests, enforces `@require_POST` and `get_object_or_404` on mutations, and renders/redirects.
- **Template (`templates/todo/`):** HTML presentation with CSRF tokens (`{% csrf_token %}`), named URLs (`{% url %}`), inheritance (`{% extends %}`), and partials (`{% include %}`).
- **URL Routing (`urls.py`):** Maps paths to named view functions.

## `admin.py` vs `apps.py`
- `admin.py` registers models and configures the Django Admin UI (`ModelAdmin`).
- `apps.py` holds app metadata (`AppConfig`) and startup hooks (`ready()`).

- **Lab Implementation:** [LAB/Exp15_Django_Todo](../LAB/Exp15_Django_Todo/README.md)
