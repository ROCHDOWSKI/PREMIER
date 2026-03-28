import uuid
import datetime

class PDQmService:
    @staticmethod
    def search_patients(search_params: dict):
        """
        Simulate an IHE PDQm search request to a Master Patient Index (MPI).
        Returns a FHIR Bundle with mock Patient resources based on the search params.
        """
        name = search_params.get('name', '')
        family = search_params.get('family', '')
        given = search_params.get('given', '')
        
        # Simple mock logic: return a few mock patients if any generic query is provided
        mock_patients = [
            {
                "fullUrl": f"urn:uuid:{uuid.uuid4()}",
                "resource": {
                    "resourceType": "Patient",
                    "id": str(uuid.uuid4()),
                    "identifier": [
                        {
                            "system": "urn:oid:1.2.250.1.213.1.4.8",
                            "value": "123456789012345", # Mock INS
                            "type": {
                                "coding": [{"system": "http://terminology.hl7.org/CodeSystem/v2-0203", "code": "NI", "display": "National unique individual identifier"}]
                            }
                        }
                    ],
                    "name": [
                        {
                            "use": "official",
                            "family": family or "Dupont",
                            "given": [given or name or "Jean"]
                        }
                    ],
                    "gender": "male",
                    "birthDate": "1980-01-01"
                },
                "search": {
                    "mode": "match"
                }
            },
            {
                "fullUrl": f"urn:uuid:{uuid.uuid4()}",
                "resource": {
                    "resourceType": "Patient",
                    "id": str(uuid.uuid4()),
                    "identifier": [
                        {
                            "system": "urn:oid:1.2.250.1.213.1.4.8",
                            "value": "987654321098765"
                        }
                    ],
                    "name": [
                        {
                            "use": "official",
                            "family": family or "Martin",
                            "given": [given or name or "Sophie"]
                        }
                    ],
                    "gender": "female",
                    "birthDate": "1992-05-14"
                },
                "search": {
                    "mode": "match"
                }
            }
        ]
        
        # Build the FHIR Bundle
        bundle = {
            "resourceType": "Bundle",
            "id": str(uuid.uuid4()),
            "type": "searchset",
            "timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat(),
            "total": len(mock_patients),
            "entry": mock_patients
        }
        
        return bundle
