import { create } from 'zustand';
import type { FhirPatient } from '../types/fhir';

interface PatientState {
  currentPatient: FhirPatient | null;
  patients: FhirPatient[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setCurrentPatient: (patient: FhirPatient | null) => void;
  setPatients: (patients: FhirPatient[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const usePatientStore = create<PatientState>((set) => ({
  currentPatient: null,
  patients: [],
  isLoading: false,
  error: null,

  setCurrentPatient: (patient) => set({ currentPatient: patient }),
  setPatients: (patients) => set({ patients }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
}));
