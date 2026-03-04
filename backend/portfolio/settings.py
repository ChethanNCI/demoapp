import os
import boto3
import json
from pathlib import Path
from botocore.exceptions import ClientError, NoCredentialsError
from django.core.exceptions import ImproperlyConfigured

# Build paths inside the project
BASE_DIR = Path(__file__).resolve().parent.parent

# --- AWS SECRETS RETRIEVAL ---
def get_aws_secret(secret_name, default_for_build="dummy-value"):
    # 1. Check if we are in Docker Build mode
    if os.environ.get('SKIP_AWS_LOOKUP') == 'True':
        return default_for_build

    region_name = "eu-north-1"
    
    try:
        client = boto3.client(service_name='secretsmanager', region_name=region_name)
        response = client.get_secret_value(SecretId=secret_name)
        secret_value = response['SecretString']
        
        try:
            data = json.loads(secret_value)
            if isinstance(data, dict):
                return data.get(secret_name, list(data.values())[0])
            return data
        except (json.JSONDecodeError, TypeError, IndexError):
            return secret_value

    except (ClientError, NoCredentialsError) as e:
        # 2. FAIL-FAST: If not building and AWS fails, CRASH. 
        # This prevents the security loophole in production.
        raise ImproperlyConfigured(
            f"FATAL: Could not retrieve {secret_name} from AWS. "
            f"Check K8s Secrets and IAM roles. Error: {e}"
        )

# Fetching secrets with safe build-time defaults
SECRET_KEY = get_aws_secret("SECRET_KEY", "build-insecure-key-123")
DB_NAME = get_aws_secret("POSTGRES_DB", "portfolio_db")
DB_USER = get_aws_secret("POSTGRES_USER", "postgres")
DB_PASS = get_aws_secret("POSTGRES_PASSWORD", "password")

# --- PRODUCTION SECURITY ---
DEBUG = os.environ.get('DEBUG', 'False') == 'True'
ALLOWED_HOSTS = os.environ.get('ALLOWED_HOSTS', '*').split(',')

# --- APPLICATION DEFINITION ---
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'api',
    'corsheaders',
    'rest_framework',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware', 
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'portfolio.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'portfolio.wsgi.application'

# --- DATABASE (POSTGRESQL) ---
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': DB_NAME,
        'USER': DB_USER,
        'PASSWORD': DB_PASS,
        'HOST': os.environ.get('DB_HOST', 'postgres-db'),
        'PORT': '5432',
    }
}

# --- STATIC & MEDIA FILES ---
STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'

# --- SECURITY HEADERS ---
if not DEBUG:
    SECURE_BROWSER_XSS_FILTER = True
    SECURE_CONTENT_TYPE_NOSNIFF = True

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'
USE_I18N = True
USE_TZ = True
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'
CORS_ALLOW_ALL_ORIGINS = True