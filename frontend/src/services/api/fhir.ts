import apiClient from './client';
import type { 
  FhirPatient, PatientData, 
  FhirCondition, ConditionData,
  FhirAllergyIntolerance, AllergyIntoleranceData,
  FhirEncounter, EncounterData 
} from '../../types/fhir';

export const fhirApi = {
  // --- Patient ---
  getPatients: async () => {
    const response = await apiClient.get<FhirPatient[]>('/api/fhir/Patient/');
    return response.data;
  },

  getPatient: async (id: string) => {
    const response = await apiClient.get<FhirPatient>(`/api/fhir/Patient/${id}/`);
    return response.data;
  },

  createPatient: async (data: PatientData) => {
    const response = await apiClient.post<FhirPatient>('/api/fhir/Patient/', { data });
    return response.data;
  },

  updatePatient: async (id: string, data: PatientData) => {
    const response = await apiClient.put<FhirPatient>(`/api/fhir/Patient/${id}/`, { data });
    return response.data;
  },

  deletePatient: async (id: string) => {
    await apiClient.delete(`/api/fhir/Patient/${id}/`);
  },

  // --- Search ---
  searchPatients: async (name: string) => {
    const response = await apiClient.get<FhirPatient[]>(`/api/fhir/Patient/?search=${name}`);
    return response.data;
  },

  searchPatientPDQ: async (params: { name?: string; family?: string; given?: string }) => {
    const query = new URLSearchParams();
    if (params.name) query.append('name', params.name);
    if (params.family) query.append('family', params.family);
    if (params.given) query.append('given', params.given);
    const response = await apiClient.get<any>(`/api/fhir/Patient/pdq_search/?${query.toString()}`);
    return response.data;
  },

  // --- Condition ---
  getConditions: async (patientId?: string) => {
    const url = patientId ? `/api/fhir/Condition/?patient=${patientId}` : '/api/fhir/Condition/';
    const response = await apiClient.get<FhirCondition[]>(url);
    return response.data;
  },

  createCondition: async (patientId: string, data: ConditionData) => {
    const response = await apiClient.post<FhirCondition>('/api/fhir/Condition/', { 
      patient: patientId,
      data 
    });
    return response.data;
  },

  updateCondition: async (id: string, data: Partial<ConditionData>) => {
    const response = await apiClient.patch<FhirCondition>(`/api/fhir/Condition/${id}/`, { data });
    return response.data;
  },

  // --- Allergy Intolerance ---
  getAllergies: async (patientId?: string) => {
    const url = patientId ? `/api/fhir/AllergyIntolerance/?patient=${patientId}` : '/api/fhir/AllergyIntolerance/';
    const response = await apiClient.get<FhirAllergyIntolerance[]>(url);
    return response.data;
  },

  createAllergy: async (patientId: string, data: AllergyIntoleranceData) => {
    const response = await apiClient.post<FhirAllergyIntolerance>('/api/fhir/AllergyIntolerance/', { 
      patient: patientId,
      data 
    });
    return response.data;
  },

  updateAllergy: async (id: string, data: Partial<AllergyIntoleranceData>) => {
    // The backend expects the data object wrapped for ModelSerializer validation
    // The serializer will do a partial update merging into the JSONB data field
    const response = await apiClient.patch<FhirAllergyIntolerance>(`/api/fhir/AllergyIntolerance/${id}/`, { data });
    return response.data;
  },

  // --- Encounter ---
  getEncounters: async (params?: { date?: string; status?: string; patient?: string }) => {
    let url = '/api/fhir/Encounter/';
    const query = new URLSearchParams();
    if (params?.date) query.append('date', params.date);
    if (params?.status) query.append('status', params.status);
    if (params?.patient) query.append('patient', params.patient);
    
    if (query.toString()) {
      url += `?${query.toString()}`;
    }
    const response = await apiClient.get<FhirEncounter[]>(url);
    return response.data;
  },

  createEncounter: async (patientId: string, data: EncounterData) => {
    const response = await apiClient.post<FhirEncounter>('/api/fhir/Encounter/', {
      patient: patientId,
      data
    });
    return response.data;
  },

  updateEncounterStatus: async (id: string, status: string) => {
    const response = await apiClient.patch<FhirEncounter>(`/api/fhir/Encounter/${id}/`, { 
      data: { status } 
    });
    return response.data;
  },

  generateEncounterSummary: async (id: string) => {
    const response = await apiClient.post<{summary: string}>(`/api/fhir/Encounter/${id}/generate-summary/`);
    return response.data;
  },

  saveEncounterSummary: async (id: string, summary: string) => {
    const response = await apiClient.post<{status: string}>(`/api/fhir/Encounter/${id}/save-summary/`, {
      summary
    });
    return response.data;
  },

  sendPatientNotification: async (encounterId: string): Promise<{ status: string, message: string, token: string }> => {
    const response = await apiClient.post(`/api/fhir/Encounter/${encounterId}/send-notification/`);
    return response.data;
  },

  // --- Billing ---
  suggestCotation: async (encounterId: string, soapNote: any) => {
    const response = await apiClient.post<{suggestions: {code: string, label: string, tarif: number, categorie: string, justification: string}[]}>('/api/billing/suggest-cotation/', {
      encounter_id: encounterId,
      soap_note: soapNote
    }, { timeout: 15000 });
    return response.data;
  },

  getCnamNomenclature: async () => {
    const response = await apiClient.get<any>('/api/billing/nomenclature/');
    return response.data;
  },

  // --- Charge Item (Facturation) ---
  createChargeItem: async (patientId: string, encounterId: string, data: any) => {
    const response = await apiClient.post<any>('/api/fhir/ChargeItem/', {
      patient: patientId,
      encounter: encounterId,
      data
    });
    return response.data;
  },

  downloadChargeItemPdf: async (chargeItemId: string) => {
    const response = await apiClient.get(`/api/billing/charge-item/${chargeItemId}/pdf/`, {
      responseType: 'blob',
    });
    return response.data;
  }
};
