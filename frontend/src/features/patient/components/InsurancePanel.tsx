import React, { useState } from 'react';
import { Shield, Plus, ShieldCheck, ShieldAlert, Edit2 } from 'lucide-react';
import { UpdateInsuranceModal } from './UpdateInsuranceModal';
import { usePatientStore } from '../../../stores/patientStore';

export const InsurancePanel: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { currentPatient } = usePatientStore();

  if (!currentPatient) return null;

  const cnamId = currentPatient.data.identifier?.find(i => i.system === 'urn:oid:cnam-tunisie')?.value;
  const statusExt = currentPatient.data.extension?.find(e => e.url === 'http://dmi.tn/insurance-status');
  const isActive = statusExt ? !!statusExt.valueBoolean : false;
  const isUndefined = statusExt === undefined;

  return (
    <div className="flex flex-col h-full bg-white pt-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
            <Shield className="w-4 h-4 text-green-600" />
          </div>
          <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest">Assurance CNAM</h3>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="p-1.5 bg-green-500/5 text-green-600 rounded-lg hover:bg-green-500 hover:text-white transition-all"
          title={isUndefined && !cnamId ? "Ajouter l'assurance" : "Modifier l'assurance"}
        >
          {isUndefined && !cnamId ? <Plus className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
        </button>
      </div>

      <div className="flex flex-col gap-2">
        {(!cnamId && isUndefined) ? (
          <div className="flex flex-col items-center justify-center py-6 text-slate-300 italic border-2 border-dashed border-slate-50 rounded-2xl">
            <Shield className="w-6 h-6 mb-2 opacity-20" />
            <p className="text-[10px] uppercase font-bold tracking-wider mb-1">Non renseignée</p>
            <p className="text-[10px]">Information CNAM manquante</p>
          </div>
        ) : (
          <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 relative overflow-hidden group">
            {/* Background decoration */}
            <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10 transition-colors ${isActive ? 'bg-green-500' : 'bg-red-500'}`} />
            
            <div className="flex items-start justify-between relative z-10">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">N° Assuré</span>
                  {cnamId ? (
                    <span className="text-sm font-mono font-bold text-slate-800">{cnamId}</span>
                  ) : (
                    <span className="text-sm italic text-slate-400">Non saisi</span>
                  )}
                </div>
                
                <div className="flex items-center gap-1.5 mt-1">
                  {isActive ? (
                    <>
                      <ShieldCheck className="w-4 h-4 text-green-500" />
                      <span className="text-xs font-bold text-green-600 uppercase tracking-widest">Droits Actifs</span>
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="w-4 h-4 text-red-500" />
                      <span className="text-xs font-bold text-red-600 uppercase tracking-widest">Droits Fermés</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <UpdateInsuranceModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        patient={currentPatient} 
      />
    </div>
  );
};
