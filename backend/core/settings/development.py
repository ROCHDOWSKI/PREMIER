from .base import *

DEBUG = config('DEBUG', default=True, cast=bool)

ALLOWED_HOSTS = config('ALLOWED_HOSTS', default='localhost,127.0.0.1').split(',')

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': config('DB_NAME', default='dmi_dev'),
        'USER': config('DB_USER', default='dmi_user'),
        'PASSWORD': config('DB_PASSWORD', default='dmi_pass'),
        'HOST': config('DB_HOST', default='localhost'),  # when doing docker-compose, this is mapped
        'PORT': config('DB_PORT', default='5432'),
    }
}

# Redis memory channel layer
CHANNEL_LAYERS = {
    "default": {
        "BACKEND": "channels_redis.core.RedisChannelLayer",
        "CONFIG": {
            "hosts": [config('REDIS_URL', default='redis://127.0.0.1:6379/0')],
        },
    },
}

CELERY_BROKER_URL = config('CELERY_BROKER_URL', default='redis://127.0.0.1:6379/1')

OLLAMA_BASE_URL = config('OLLAMA_BASE_URL', default='http://localhost:11434')
LLM_MODEL = config('LLM_MODEL', default='llama3')
