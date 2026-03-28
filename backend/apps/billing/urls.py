from django.urls import path
from .views import SuggestCotationView, CnamNomenclatureView, ChargeItemPDFView

app_name = 'billing'

urlpatterns = [
    path('suggest-cotation/', SuggestCotationView.as_view(), name='suggest_cotation'),
    path('nomenclature/', CnamNomenclatureView.as_view(), name='cnam_nomenclature'),
    path('charge-item/<uuid:pk>/pdf/', ChargeItemPDFView.as_view(), name='chargeitem_pdf'),
]
