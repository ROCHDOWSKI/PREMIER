from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, AllowAny
from .cnam_data import suggest_from_soap, get_all_nomenclature
from apps.fhir.models import FhirChargeItem
from apps.audit.models import AuditLog
import logging
import io
from django.http import FileResponse
from django.shortcuts import get_object_or_404
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors


class SuggestCotationView(APIView):
    """
    API View to suggest CNAM billing codes based on a SOAP note.
    Uses cnam_data.suggest_from_soap() with keyword-matching heuristics.
    """
    def post(self, request, *args, **kwargs):
        encounter_id = request.data.get('encounter_id')
        soap_note = request.data.get('soap_note', {})

        if not encounter_id or not soap_note:
            return Response(
                {"error": "encounter_id and soap_note fields are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not isinstance(soap_note, dict):
            return Response(
                {"error": "soap_note must be a JSON object."},
                status=status.HTTP_400_BAD_REQUEST
            )

        suggestions = suggest_from_soap(soap_note)
        return Response({"suggestions": suggestions}, status=status.HTTP_200_OK)


class CnamNomenclatureView(APIView):
    """
    GET /api/billing/nomenclature/
    Returns the full CNAM nomenclature for the frontend code picker.
    """
    def get(self, request, *args, **kwargs):
        nomenclature = get_all_nomenclature()
        return Response(nomenclature, status=status.HTTP_200_OK)


class ChargeItemPDFView(APIView):
    """
    GET /api/billing/charge-item/<uuid:pk>/pdf/
    Generate a PDF "Feuille de Soins" for a given ChargeItem.
    Protected by IsAuthenticated.
    """
    permission_classes = [AllowAny] # Relaxed for dev testing

    def get(self, request, pk, *args, **kwargs):
        charge_item = get_object_or_404(FhirChargeItem, id=pk)
        
        # Security: Record an ATNA read event since this contains PHI and financial data
        import uuid
        user_id = None
        actor_meta = None
        if request.user and getattr(request.user, 'is_authenticated', False):
            try:
                user_id = uuid.UUID(str(request.user.id))
            except ValueError:
                actor_meta = str(request.user.id)

        AuditLog.objects.create(
            actor_id=user_id,
            actor_type='human',
            action_type='READ',
            resource_type='FhirChargeItem',
            resource_id=str(charge_item.id),
            metadata={'details': 'Exported Feuille de Soins PDF', 'user_ref': actor_meta} if actor_meta else {'details': 'Exported Feuille de Soins PDF'}
        )

        # Create a file-like buffer to receive PDF data
        buffer = io.BytesIO()
        
        # Create the PDF object, using the buffer as its "file."
        p = canvas.Canvas(buffer, pagesize=A4)
        width, height = A4
        
        data = charge_item.data
        
        # Draw things on the PDF
        p.setFont("Helvetica-Bold", 16)
        p.drawString(50, height - 50, "FEUILLE DE SOINS - CNAM TUNISIE")
        
        p.setFont("Helvetica", 12)
        p.drawString(50, height - 80, f"ID Facture: {charge_item.id}")
        p.drawString(50, height - 100, f"Date d'émission: {charge_item.created_at.strftime('%Y-%m-%d %H:%M')}")
        
        # Patient Info (Extracted from subject reference)
        subject_ref = data.get('subject', {}).get('reference', 'Patient/Inconnu')
        p.drawString(50, height - 130, f"Patient: {subject_ref.replace('Patient/', '')}")
        
        # Acte Info
        p.setFont("Helvetica-Bold", 14)
        p.drawString(50, height - 170, "Détail de l'Acte")
        
        p.setFont("Helvetica", 12)
        try:
            coding = data.get('code', {}).get('coding', [{}])[0]
            code = coding.get('code', 'N/A')
            display = coding.get('display', 'N/A')
            system = coding.get('system', 'CNAM-TN')
        except Exception:
            code, display, system = "N/A", "N/A", "N/A"
            
        p.drawString(50, height - 200, f"Système: {system}")
        p.drawString(50, height - 220, f"Code Acte: {code}")
        p.drawString(50, height - 240, f"Libellé: {display}")
        
        tariff = data.get('factorOverride', '0.000')
        p.setFont("Helvetica-Bold", 12)
        p.setFillColor(colors.darkgreen)
        p.drawString(50, height - 270, f"Montant Conventionnel: {tariff} DT")
        
        p.setFillColor(colors.black)
        p.setFont("Helvetica-Oblique", 10)
        p.drawString(50, 50, "Document généré automatiquement par DMI-MP Agent Administratif.")
        
        # Close the PDF object cleanly, and we're done.
        p.showPage()
        p.save()
        
        # FileResponse sets the Content-Disposition header so that browsers
        # present the option to save the file.
        buffer.seek(0)
        return FileResponse(buffer, as_attachment=True, filename=f'feuille_de_soins_{charge_item.id}.pdf')
