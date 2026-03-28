from rest_framework import serializers
from .models import FhirPatient, FhirCondition, FhirAllergyIntolerance, FhirEncounter, FhirChargeItem

class FhirPatientSerializer(serializers.ModelSerializer):
    class Meta:
        model = FhirPatient
        fields = ['id', 'resource_type', 'data', 'created_at', 'updated_at']
        read_only_fields = ['id', 'resource_type', 'created_at', 'updated_at']

    def validate_data(self, value):
        res_type = value.get('resourceType')
        if not res_type or res_type != 'Patient':
            raise serializers.ValidationError(
                "Invalid or missing resourceType: expected 'Patient'."
            )
        return value

class FhirConditionSerializer(serializers.ModelSerializer):
    class Meta:
        model = FhirCondition
        fields = ['id', 'patient', 'resource_type', 'data', 'created_at', 'updated_at']
        read_only_fields = ['id', 'resource_type', 'created_at', 'updated_at']

    def validate_data(self, value):
        res_type = value.get('resourceType')
        if res_type is not None and res_type != 'Condition':
            raise serializers.ValidationError(
                f"Invalid resourceType: expected 'Condition', got '{res_type}'"
            )
        return value

    def create(self, validated_data):
        # Auto-link patient if subject reference exists and patient is not provided
        if not validated_data.get('patient') and 'data' in validated_data:
            subject = validated_data['data'].get('subject', {})
            ref = subject.get('reference', '')
            if ref.startswith('Patient/'):
                try:
                    patient_id = ref.split('/')[-1]
                    validated_data['patient_id'] = patient_id
                except Exception:
                    pass
        return super().create(validated_data)

    def update(self, instance, validated_data):
        if 'data' in validated_data:
            new_data = validated_data.pop('data')
            merged = dict(instance.data)
            merged.update(new_data)
            validated_data['data'] = merged
        return super().update(instance, validated_data)

class FhirAllergyIntoleranceSerializer(serializers.ModelSerializer):
    class Meta:
        model = FhirAllergyIntolerance
        fields = ['id', 'patient', 'resource_type', 'data', 'created_at', 'updated_at']
        read_only_fields = ['id', 'resource_type', 'created_at', 'updated_at']
        extra_kwargs = {'patient': {'required': False}}

    def validate_data(self, value):
        res_type = value.get('resourceType')
        if res_type is not None and res_type != 'AllergyIntolerance':
            raise serializers.ValidationError(
                f"Invalid resourceType: expected 'AllergyIntolerance', got '{res_type}'"
            )
        return value

    def create(self, validated_data):
        # Auto-link patient if it exists in data but not provided directly
        if not validated_data.get('patient') and 'data' in validated_data:
            patient_ref = validated_data['data'].get('patient', {})
            ref = patient_ref.get('reference', '')
            if ref.startswith('Patient/'):
                try:
                    patient_id = ref.split('/')[-1]
                    validated_data['patient_id'] = patient_id
                except Exception:
                    pass
        return super().create(validated_data)

    def update(self, instance, validated_data):
        if 'data' in validated_data:
            new_data = validated_data.pop('data')
            merged = dict(instance.data)
            merged.update(new_data)
            validated_data['data'] = merged
        return super().update(instance, validated_data)

class FhirEncounterSerializer(serializers.ModelSerializer):
    class Meta:
        model = FhirEncounter
        fields = ['id', 'patient', 'resource_type', 'data', 'created_at', 'updated_at']
        read_only_fields = ['id', 'resource_type', 'created_at', 'updated_at']
        extra_kwargs = {'patient': {'required': False}}

    def validate_data(self, value):
        res_type = value.get('resourceType')
        if res_type is not None and res_type != 'Encounter':
            raise serializers.ValidationError(
                f"Invalid resourceType: expected 'Encounter', got '{res_type}'"
            )
        status = value.get('status')
        if status and status not in ['planned', 'arrived', 'in-progress', 'finished', 'cancelled']:
            raise serializers.ValidationError(f"Invalid status: {status}")
        return value

    def create(self, validated_data):
        if not validated_data.get('patient') and 'data' in validated_data:
            subject = validated_data['data'].get('subject', {})
            ref = subject.get('reference', '')
            if ref.startswith('Patient/'):
                try:
                    patient_id = ref.split('/')[-1]
                    validated_data['patient_id'] = patient_id
                except Exception:
                    pass
        return super().create(validated_data)

    def update(self, instance, validated_data):
        if 'data' in validated_data:
            new_data = validated_data.pop('data')
            merged = dict(instance.data)
            merged.update(new_data)
            validated_data['data'] = merged
        return super().update(instance, validated_data)

class FhirChargeItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = FhirChargeItem
        fields = ['id', 'patient', 'encounter', 'resource_type', 'data', 'created_at', 'updated_at']
        read_only_fields = ['id', 'resource_type', 'created_at', 'updated_at']
        extra_kwargs = {'patient': {'required': False}, 'encounter': {'required': False}}

    def validate_data(self, value):
        res_type = value.get('resourceType')
        if res_type is not None and res_type != 'ChargeItem':
            raise serializers.ValidationError(
                f"Invalid resourceType: expected 'ChargeItem', got '{res_type}'"
            )
        return value

    def create(self, validated_data):
        if 'data' in validated_data:
            subject = validated_data['data'].get('subject', {})
            ref_patient = subject.get('reference', '')
            if ref_patient.startswith('Patient/'):
                try:
                    validated_data['patient_id'] = ref_patient.split('/')[-1]
                except Exception:
                    pass
            
            context = validated_data['data'].get('context', {})
            if not context:
                # Also fall back to encounter
                context = validated_data['data'].get('encounter', {})
            ref_encounter = context.get('reference', '')
            if ref_encounter.startswith('Encounter/'):
                try:
                    validated_data['encounter_id'] = ref_encounter.split('/')[-1]
                except Exception:
                    pass

        return super().create(validated_data)

    def update(self, instance, validated_data):
        if 'data' in validated_data:
            new_data = validated_data.pop('data')
            merged = dict(instance.data)
            merged.update(new_data)
            validated_data['data'] = merged
        return super().update(instance, validated_data)

