# Stage 1: Build dependencies
FROM python:3.12-slim as builder
WORKDIR /app
COPY requirements.txt .
# Ensure dependencies are installed to a specific location
RUN pip install --user --no-cache-dir -r requirements.txt gunicorn

# Stage 2: Final Image
FROM python:3.12-slim
WORKDIR /app

# Create non-root user
RUN groupadd -r dodo && useradd -r -g dodo -m dodo

# Copy dependencies from builder to the correct home directory
COPY --from=builder /root/.local /home/dodo/.local

# Ensure the app code is present
COPY . .

# --- CRITICAL FIXES ---
# 1. Update PATH so python can find 'manage.py' dependencies during build
ENV PATH=/home/dodo/.local/bin:$PATH
ENV PYTHONUNBUFFERED=1

# 2. Set ownership BEFORE running collectstatic
RUN chown -R dodo:dodo /app /home/dodo

# 3. Run collectstatic as the non-root user
USER dodo
ENV SKIP_AWS_LOOKUP=True
RUN python manage.py collectstatic --noinput


# Unset it so the production pod doesn't use dummy values
ENV SKIP_AWS_LOOKUP=False

EXPOSE 8000

CMD ["gunicorn", "--bind", "0.0.0.0:8000", "--workers", "3", "portfolio.wsgi:application"]