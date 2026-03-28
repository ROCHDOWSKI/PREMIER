import { useQuery } from '@tanstack/react-query';
import { fhirApi } from '../services/api/fhir';

export function useSearchPDQ(params: { name?: string; family?: string; given?: string }) {
  return useQuery({
    queryKey: ['pdq-search', params],
    queryFn: () => fhirApi.searchPatientPDQ(params),
    enabled: !!(params.name || params.family || params.given),
  });
}
