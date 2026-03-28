import React from 'react';
import { AlertCircle, Plus } from 'lucide-react';
import type { FhirAllergyIntolerance } from '../../../types/fhir';

interface AllergyListProps {
  allergies: FhirAllergyIntolerance[];
  onAdd: () => void;
}

export const AllergyList: React.FC<AllergyListProps> = ({ allergies, onAdd }) => {
  const getCriticalityBadge = (criticality?: string) => {
    switch (criticality) {
      case 'high':
        return (
          <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[10px] font-bold uppercase tracking-wider border border-red-100">
            Élevée
          </span>
        );
      case 'low':
        return (
          <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 text-[10px] font-bold uppercase tracking-wider border border-amber-100">
            Faible
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-full bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider border border-slate-200">
            Inconnue
          </span>
        );
    }
  };

  return (
    <div className="flex flex-col h-full bg-white pt-4 border-t border-slate-50">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
            <AlertCircle className="w-4 h-4 text-red-600" />
          </div>
          <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest">Allergies</h3>
        </div>
        <button 
          onClick={onAdd}
          className="p-1.5 bg-red-500/5 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"
          title="Ajouter une allergie"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
        {allergies.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-6 text-slate-300 italic border-2 border-dashed border-slate-50 rounded-2xl">
            <AlertCircle className="w-6 h-6 mb-2 opacity-20" />
            <p className="text-[10px] uppercase font-bold tracking-wider mb-1">Aucune allergie</p>
            <p className="text-[10px]">Signalée par le patient</p>
          </div>
        ) : (
          allergies.map((allergy) => {
            const criticality = allergy.data.criticality;
            return (
              <div 
                key={allergy.id} 
                className="group p-3 rounded-xl border border-slate-100 hover:border-red-500/20 hover:bg-red-500/[0.02] transition-all flex items-center justify-between"
              >
                <div className="flex flex-col gap-1 w-full">
                  <span className="text-sm font-semibold text-slate-700">
                    {allergy.data.code?.text || 'Substance inconnue'}
                  </span>
                  <div>{getCriticalityBadge(criticality)}</div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
