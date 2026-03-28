import factory
from faker import Faker
from apps.fhir.models import FhirPatient, FhirCondition, FhirAllergyIntolerance

fake = Faker('fr_FR')


class FhirPatientFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = FhirPatient

    data = factory.LazyFunction(lambda: {
        "resourceType": "Patient",
        "name": [{"family": fake.last_name(), "given": [fake.first_name()]}],
        "birthDate": fake.date_of_birth(minimum_age=18, maximum_age=90).isoformat(),
        "gender": fake.random_element(elements=["male", "female"]),
        "active": True,
    })


class FhirConditionFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = FhirCondition

    patient = factory.SubFactory(FhirPatientFactory)
    data = factory.LazyFunction(lambda: {
        "resourceType": "Condition",
        "clinicalStatus": {"coding": [{"code": "active"}]},
        "code": {
            "coding": [{
                "system": "http://snomed.info/sct",
                "code": "73211009",
                "display": "Diabète sucré",
            }]
        },
    })


class FhirAllergyIntoleranceFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = FhirAllergyIntolerance

    patient = factory.SubFactory(FhirPatientFactory)
    data = factory.LazyFunction(lambda: {
        "resourceType": "AllergyIntolerance",
        "clinicalStatus": {"coding": [{"code": "active"}]},
        "criticality": "high",
        "code": {
            "coding": [{
                "system": "http://snomed.info/sct",
                "code": "372687004",
                "display": "Amoxicillin",
            }]
        },
    })
