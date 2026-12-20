from pathlib import Path
from decouple import Csv, config

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = config('SECRET_KEY')
DEBUG = config('DEBUG', default=False, cast=bool)
ALLOWED_HOSTS = config('ALLOWED_HOSTS', default='localhost,127.0.0.1', cast=Csv())

# ── Apps ──────────────────────────────────────────────
DJANGO_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'django.contrib.sitemaps',
]

THIRD_PARTY_APPS = [
    'rest_framework',
    'rest_framework_simplejwt',
    'rest_framework_simplejwt.token_blacklist',
    'corsheaders',
]

LOCAL_APPS = [
    'apps.users',
    'apps.appointments',
    'apps.comments',
    'apps.chat_gateway',
    'apps.common',
    'apps.articles',
]

INSTALLED_APPS = DJANGO_APPS + THIRD_PARTY_APPS + LOCAL_APPS

# ── Middleware ─────────────────────────────────────────
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'corsheaders.middleware.CorsMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'config.urls'

# ── Database (PostgreSQL) ──────────────────────────────
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': config('DB_NAME'),
        'USER': config('DB_USER'),
        'PASSWORD': config('DB_PASSWORD'),
        'HOST': config('DB_HOST', default='localhost'),
        'PORT': config('DB_PORT', default='5432'),
        'CONN_MAX_AGE': config('DB_CONN_MAX_AGE', default=60, cast=int),
        'CONN_HEALTH_CHECKS': True,
    }
}

# ── Custom User Model ──────────────────────────────────
AUTH_USER_MODEL = 'users.User'

# ── DRF ───────────────────────────────────────────────
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ),
    'DEFAULT_PERMISSION_CLASSES': (
        'rest_framework.permissions.IsAuthenticated',
    ),
}

# ── JWT ───────────────────────────────────────────────
from datetime import timedelta

SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(days=7),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=30),
    'AUTH_HEADER_TYPES': ('Bearer',),
}

# ── AI Service (apps/chat_gateway, contract: API.md v1) ─
# Base URL of the AI Service, without the /v1 path. HTTPS in production.
AI_SERVICE_BASE_URL = config('AI_SERVICE_BASE_URL', default='')

# API key for the AI Service (sent as `Authorization: Bearer <key>`). Server-side only:
# never commit it, never log it, never send it to a browser or app. Load it from the
# environment / secret manager. One key per environment.
AI_SERVICE_API_KEY = config('AI_SERVICE_API_KEY', default='')

# The AI Service uses a certificate from its own private CA. This is the PEM file of that CA
# (public, safe to commit). Certificate verification is never turned off. Leave empty only if
# the service is later moved behind a publicly trusted certificate.
AI_SERVICE_CA_BUNDLE = config(
    'AI_SERVICE_CA_BUNDLE',
    default=str(BASE_DIR / 'certs' / 'kamelion-ai-ca.crt'),
)

# API.md §7.2: 30 s client timeout, one retry after 2 s.
AI_SERVICE_TIMEOUT = config('AI_SERVICE_TIMEOUT', default=30, cast=int)
AI_SERVICE_RETRY_DELAY = config('AI_SERVICE_RETRY_DELAY', default=2, cast=float)

# Shown in the fallback message when the AI Service is unavailable (API.md §7.3).
CLINIC_PHONE_NUMBER = config('CLINIC_PHONE_NUMBER', default='')
# ── SMS (PanelChi) ─────────────────────────────────────
# SMS_PROVIDER controls how request_otp() delivers its code:
#   - 'console' (default): print the code to the server log only -
#     no real SMS is sent. Used for local development.
#   - 'panelchi': send via the PanelChi pattern-SMS API below.
SMS_PROVIDER = config('SMS_PROVIDER', default='console')

PANELCHI_BASE_URL = config('PANELCHI_BASE_URL', default='https://api.panelchi.com')
PANELCHI_TIMEOUT = config('PANELCHI_TIMEOUT', default=10, cast=int)
PANELCHI_SMS_TOKEN = config('PANELCHI_SMS_TOKEN', default='')
# May be left blank to use the account's default sender.
PANELCHI_SOURCE_NUMBER = config('PANELCHI_SOURCE_NUMBER', default='')

# Pattern slug for the OTP step (apps/users - covers both first-time
# and returning-user login, since verify_otp() is a single shared
# step for both). Set once the pattern is created and approved in the
# PanelChi dashboard.
PANELCHI_PATTERN_LOGIN = config('PANELCHI_PATTERN_LOGIN', default='')

# Appointment decision notices (apps/appointments/notifications.py),
# sent when an admin approves / disapproves a pending reservation.
PANELCHI_PATTERN_APPOINTMENT_APPROVED = config('PANELCHI_PATTERN_APPOINTMENT_APPROVED', default='')
PANELCHI_PATTERN_APPOINTMENT_REJECTED = config('PANELCHI_PATTERN_APPOINTMENT_REJECTED', default='')

# Separate day-before reminder; approval/rejection patterns remain unchanged.
PANELCHI_PATTERN_APPOINTMENT_REMINDER = config('PANELCHI_PATTERN_APPOINTMENT_REMINDER', default='')

# ── CORS ──────────────────────────────────────────────
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
CSRF_TRUSTED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

# ── Static ────────────────────────────────────────────
STATIC_URL = '/static/'
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# Public frontend origin for canonical, sitemap and social-preview URLs.
SITE_DOMAIN = config('SITE_DOMAIN', default='https://drnegarmashoori.ir').rstrip('/')
if SITE_DOMAIN and SITE_DOMAIN not in CSRF_TRUSTED_ORIGINS:
    CSRF_TRUSTED_ORIGINS.append(SITE_DOMAIN)

# ── Media (uploaded files, e.g. article images) ────────
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'
FILE_UPLOAD_PERMISSIONS = 0o644
FILE_UPLOAD_DIRECTORY_PERMISSIONS = 0o755

# ── Logging ───────────────────────────────────────────
# Django's own default logging config only sends request-error
# tracebacks to the console when DEBUG=True (its 'console' handler
# has a require_debug_true filter baked in). Since this project runs
# with DEBUG=False, that meant every unhandled 500 was being silently
# swallowed - `docker compose logs backend` showed only the plain
# access-log line, never the actual Python traceback. This overrides
# that: a console handler with no such filter, so tracebacks for any
# unhandled exception always show up in the container logs.
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'console': {
            'class': 'logging.StreamHandler',
        },
    },
    'root': {
        'handlers': ['console'],
        'level': 'INFO',
    },
    'loggers': {
        'django': {
            'handlers': ['console'],
            'level': 'INFO',
            'propagate': False,
        },
        'django.request': {
            'handlers': ['console'],
            'level': 'ERROR',
            'propagate': False,
        },
    },
}

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [BASE_DIR / 'templates'],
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

