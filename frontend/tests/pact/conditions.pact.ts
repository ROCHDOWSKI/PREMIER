import { PactV3, MatchersV3 } from '@pact-foundation/pact';
import path from 'path';

const { like, eachLike, string, uuid } = MatchersV3;

const provider = new PactV3({
  consumer: 'DMI-Frontend',
  provider: 'DMI-Backend',
  dir: path.resolve(process.cwd(), 'pact/pacts'),
});

/*
 * Provider Scrutiny Evidence:
 * - Handler: backend/apps/fhir/views.py (Action: list)
 * - Serializer: backend/apps/fhir/serializers.py (FhirConditionSerializer)
 * - Logic: Filtered by ?patient={uuid}
 * - Status: 200 OK
 */
provider
  .addInteraction({
    states: [{ name: 'patient has medical history' }],
    uponReceiving: 'a request for conditions filtered by patient',
    withRequest: {
      method: 'GET',
      path: '/api/fhir/Condition/',
      query: { patient: '550e8400-e29b-41d4-a716-446655440000' },
    },
    willRespondWith: {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
      body: eachLike({
        id: uuid('550e8400-e29b-41d4-a716-446655440000'),
        resource_type: 'Condition',
        data: like({
          resourceType: 'Condition',
          clinicalStatus: {
            coding: [{ code: 'active', display: 'Active' }]
          },
          code: {
            text: string('Hypertension')
          },
          subject: {
            reference: string('Patient/550e8400-e29b-41d4-a716-446655440000')
          }
        }),
        created_at: string('2026-03-17T00:00:00Z'),
        updated_at: string('2026-03-17T00:00:00Z'),
      }),
    },
  });

/*
 * Provider Scrutiny Evidence:
 * - Handler: backend/apps/fhir/views.py (Action: create)
 * - Logic: Automatic patient extraction from subject.reference
 * - Status: 201 Created
 */
provider
  .addInteraction({
    states: [{ name: 'patient exists' }],
    uponReceiving: 'a request to create a condition',
    withRequest: {
      method: 'POST',
      path: '/api/fhir/Condition/',
      body: {
        data: {
          resourceType: 'Condition',
          clinicalStatus: {
            coding: [{ code: 'active', display: 'Active' }]
          },
          code: { text: 'Migraine chronique' },
          subject: { reference: 'Patient/550e8400-e29b-41d4-a716-446655440000' }
        }
      },
    },
    willRespondWith: {
      status: 201,
      body: {
        id: uuid('550e8400-e29b-41d4-a716-446655440001'),
        resource_type: 'Condition',
        data: like({
          resourceType: 'Condition',
          code: { text: 'Migraine chronique' }
        })
      }
    },
  });

export { provider };
