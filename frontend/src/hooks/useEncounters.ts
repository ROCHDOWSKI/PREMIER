import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fhirApi } from '../services/api/fhir';
import type { EncounterData } from '../types/fhir';

export const useEncounters = (params?: { date?: string; status?: string; patient?: string }) => {
  return useQuery({
    queryKey: ['encounters', params],
    queryFn: () => fhirApi.getEncounters(params),
  });
};

export const useCreateEncounter = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ patientId, data }: { patientId: string; data: EncounterData }) =>
      fhirApi.createEncounter(patientId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['encounters'] });
    },
  });
};

export const useUpdateEncounterStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      fhirApi.updateEncounterStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['encounters'] });
    },
  });
};
