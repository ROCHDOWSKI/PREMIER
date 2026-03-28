import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fhirApi } from '../services/api/fhir';
import type { AllergyIntoleranceData } from '../types/fhir';

export const useAllergies = (patientId?: string) => {
  return useQuery({
    queryKey: ['allergies', patientId],
    queryFn: () => fhirApi.getAllergies(patientId),
    enabled: !!patientId,
  });
};

export const useCreateAllergy = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ patientId, data }: { patientId: string; data: AllergyIntoleranceData }) =>
      fhirApi.createAllergy(patientId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['allergies', variables.patientId] });
    },
  });
};

export const useUpdateAllergy = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<AllergyIntoleranceData> }) =>
      fhirApi.updateAllergy(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allergies'] });
    },
  });
};
