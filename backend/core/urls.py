from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/health/', include('apps.core_api.urls')),
    path('api/fhir/', include('apps.fhir.urls')),
    path('api/billing/', include('apps.billing.urls')),
]
