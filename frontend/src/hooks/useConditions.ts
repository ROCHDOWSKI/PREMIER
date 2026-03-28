import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fhirApi } from '../services/api/fhir';
import type { ConditionData } from '../types/fhir';

export const useConditions = (patientId?: string) => {
  return useQuery({
    queryKey: ['conditions', patientId],
    queryFn: () => fhirApi.getConditions(patientId),
    enabled: !!patientId,
  });
};

export const useCreateCondition = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ patientId, data }: { patientId: string; data: ConditionData }) =>
      fhirApi.createCondition(patientId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['conditions', variables.patientId] });
    },
  });
};

export const useUpdateCondition = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      fhirApi.updateCondition(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conditions'] });
    },
  });
};
