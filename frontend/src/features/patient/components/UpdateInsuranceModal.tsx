import React, { useState, useEffect } from 'react';
import { X, Save, Shield } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { fhirApi } from '../../../services/api/fhir';
import { usePatientStore } from '../../../stores/patientStore';
import type { FhirPatient } from '../../../types/fhir';

interface UpdateInsuranceModalProps {
  isOpen: boolean;
  onClose: () => void;
  patient: FhirPatient;
}

export const UpdateInsuranceModal: React.FC<UpdateInsuranceModalProps> = ({ isOpen, onClose, patient }) => {
  const [cnamNumber, setCnamNumber] = useState('');
  const [isActive, setIsActive] = useState(false);
  const queryClient = useQueryClient();
  const { setCurrentPatient } = usePatientStore();

  useEffect(() => {
    if (isOpen) {
      const cnamId = patient.data.identifier?.find(i => i.system === 'urn:oid:cnam-tunisie')?.value || '';
      const statusExt = patient.data.extension?.find(e => e.url === 'http://dmi.tn/insurance-status');
      setCnamNumber(cnamId);
      setIsActive(statusExt ? !!statusExt.valueBoolean : false);
    }
  }, [isOpen, patient]);

  const mutation = useMutation({
    mutationFn: async () => {
      const updatedData = { ...patient.data };
      
      const otherIdentifiers = updatedData.identifier?.filter(i => i.system !== 'urn:oid:cnam-tunisie') || [];
      if (cnamNumber) {
        updatedData.identifier = [...otherIdentifiers, { system: 'urn:oid:cnam-tunisie', value: cnamNumber }];
      } else {
        updatedData.identifier = otherIdentifiers;
      }

      const otherExtensions = updatedData.extension?.filter(e => e.url !== 'http://dmi.tn/insurance-status') || [];
      updatedData.extension = [...otherExtensions, { url: 'http://dmi.tn/insurance-status', valueBoolean: isActive }];

      return fhirApi.updatePatient(patient.id, updatedData);
    },
    onSuccess: (updatedPatient) => {
      queryClient.invalidateQueries({ queryKey: ['patients'] });
      setCurrentPatient(updatedPatient);
      onClose();
    },
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Couverture d'Assurance</h2>
              <p className="text-sm text-slate-500">Mettre à jour les droits CNAM</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 ml-1 block">
              Numéro d'Assuré Social (CNAM)
            </label>
            <input 
              type="text" 
              value={cnamNumber}
              onChange={(e) => setCnamNumber(e.target.value)}
              placeholder="Ex: 1234567890" 
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-mono tracking-wider"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div>
              <h4 className="font-semibold text-slate-800">Statut des droits</h4>
              <p className="text-xs text-slate-500">Activer si les droits du patient sont à jour.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
            </label>
          </div>
          
          {mutation.isError && (
            <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100">
              Une erreur est survenue lors de la mise à jour des droits.
            </div>
          )}
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50 flex items-center justify-end gap-3 shrink-0">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 text-slate-600 font-medium hover:bg-slate-200 transition-colors rounded-xl"
            disabled={mutation.isPending}
          >
            Annuler
          </button>
          <button 
            onClick={() => mutation.mutate()}
            disabled={mutation.isPending}
            className="px-6 py-2.5 bg-green-500 text-white font-medium hover:bg-green-600 transition-colors rounded-xl shadow-lg shadow-green-500/20 flex items-center gap-2"
          >
            {mutation.isPending ? 'Enregistrement...' : (
              <>
                <Save className="w-4 h-4" />
                Enregistrer
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
