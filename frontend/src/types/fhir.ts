export interface FhirResource {
  id: string;
  resource_type: string;
  data: any;
  created_at: string;
  updated_at: string;
}

export interface PatientData {
  resourceType: 'Patient';
  active?: boolean;
  identifier?: Array<{
    system?: string;
    value?: string;
  }>;
  extension?: Array<{
    url?: string;
    valueBoolean?: boolean;
  }>;
  name?: Array<{
    family?: string;
    given?: string[];
    prefix?: string[];
  }>;
  telecom?: Array<{
    system?: string;
    value?: string;
    use?: string;
  }>;
  gender?: 'male' | 'female' | 'other' | 'unknown';
  birthDate?: string;
  address?: Array<{
    line?: string[];
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  }>;
}

export interface FhirPatient extends FhirResource {
  resource_type: 'Patient';
  data: PatientData;
}

export interface ConditionData {
  resourceType: 'Condition';
  clinicalStatus?: {
    coding: Array<{ code: string; display: string }>;
  };
  code?: {
    coding: Array<{ code: string; display: string; system: string }>;
    text?: string;
  };
  subject: {
    reference: string;
  };
}

export interface FhirCondition extends FhirResource {
  resource_type: 'Condition';
  data: ConditionData;
}

export interface AllergyIntoleranceData {
  resourceType: 'AllergyIntolerance';
  clinicalStatus?: {
    coding: Array<{ code: string; display?: string }>;
  };
  criticality?: 'low' | 'high' | 'unable-to-assess';
  code?: {
    coding?: Array<{ code: string; display?: string; system?: string }>;
    text?: string;
  };
  patient: {
    reference: string;
  };
}

export interface FhirAllergyIntolerance extends FhirResource {
  resource_type: 'AllergyIntolerance';
  data: AllergyIntoleranceData;
}

export type EncounterStatus = 'planned' | 'arrived' | 'in-progress' | 'finished' | 'cancelled';

export interface EncounterData {
  resourceType: 'Encounter';
  status: EncounterStatus;
  subject: {
    reference: string;
  };
}

export interface FhirEncounter extends FhirResource {
  resource_type: 'Encounter';
  patient?: string;
  data: EncounterData;
}
