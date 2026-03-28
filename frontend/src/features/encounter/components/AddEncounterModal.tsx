import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fhirApi } from '../../../services/api/fhir';
import { useCreateEncounter } from '../../../hooks/useEncounters';
import { X, Search, Loader2 } from 'lucide-react';
import type { FhirPatient } from '../../../types/fhir';

interface AddEncounterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddEncounterModal({ isOpen, onClose }: AddEncounterModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const { data: patients, isLoading } = useQuery({
    queryKey: ['patientsSearch', searchTerm],
    queryFn: () => fhirApi.searchPatients(searchTerm),
    enabled: searchTerm.length > 2,
  });

  const createEncounter = useCreateEncounter();

  if (!isOpen) return null;

  const handleAddPatient = (patient: FhirPatient) => {
    createEncounter.mutate(
      {
        patientId: patient.id,
        data: {
          resourceType: 'Encounter',
          status: 'planned',
          subject: { reference: `Patient/${patient.id}` }
        }
      },
      {
        onSuccess: () => {
          onClose();
        }
      }
    );
  };

  const formatName = (patient: FhirPatient) => {
    const name = patient.data.name?.[0];
    if (!name) return 'Inconnu';
    return `${name.given?.join(' ')} ${name.family?.toUpperCase()}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/20 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg border border-slate-100 overflow-hidden flex flex-col max-h-[80vh]">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <h2 className="text-xl font-bold tracking-tight text-slate-800">Ajouter à la file d'attente</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher un patient par nom..."
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
            />
          </div>

          <div className="space-y-3">
            {isLoading && (
              <div className="flex justify-center p-4">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            )}
            
            {!isLoading && patients?.length === 0 && searchTerm.length > 2 && (
              <div className="text-center p-6 text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                Aucun patient trouvé.
              </div>
            )}

            {!isLoading && patients?.map(patient => (
              <div key={patient.id} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-xl hover:border-primary/30 transition-all shadow-sm">
                <div>
                  <div className="font-bold text-slate-800">{formatName(patient)}</div>
                  <div className="text-sm text-slate-500">
                    {patient.data.birthDate} • {patient.data.gender}
                  </div>
                </div>
                <button
                  onClick={() => handleAddPatient(patient)}
                  disabled={createEncounter.isPending}
                  className="px-4 py-2 bg-slate-100 hover:bg-primary hover:text-white transition-colors rounded-lg text-sm font-semibold disabled:opacity-50"
                >
                  {createEncounter.isPending ? 'Ajout...' : 'Ajouter'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
