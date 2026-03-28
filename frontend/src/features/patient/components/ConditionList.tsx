import React from 'react';
import { CheckCircle2, History, Plus } from 'lucide-react';
import type { FhirCondition } from '../../../types/fhir';
import { useUpdateCondition } from '../../../hooks/useConditions';

interface ConditionListProps {
  conditions: FhirCondition[];
  onAdd: () => void;
}

export const ConditionList: React.FC<ConditionListProps> = ({ conditions, onAdd }) => {
  const updateMutation = useUpdateCondition();

  const handleResolve = (condition: FhirCondition) => {
    updateMutation.mutate({
      id: condition.id,
      data: {
        clinicalStatus: {
          coding: [{ code: 'resolved', display: 'Resolved' }]
        }
      }
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider border border-blue-100">
            actif
          </span>
        );
      case 'resolved':
        return (
          <span className="px-2 py-0.5 rounded-full bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-wider border border-slate-100">
            résolu
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-full bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider border border-slate-200">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
            <History className="w-4 h-4 text-blue-600" />
          </div>
          <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest">Antécédents</h3>
        </div>
        <button 
          onClick={onAdd}
          className="p-1.5 bg-primary/5 text-primary rounded-lg hover:bg-primary hover:text-white transition-all"
          title="Ajouter un antécédent"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
        {conditions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-slate-300 italic border-2 border-dashed border-slate-50 rounded-2xl">
            <History className="w-8 h-8 mb-2 opacity-20" />
            <p className="text-xs">Aucun antécédent enregistré</p>
          </div>
        ) : (
          conditions.map((condition) => {
            const status = condition.data.clinicalStatus?.coding[0]?.code || 'unknown';
            return (
              <div 
                key={condition.id} 
                className="group p-3 rounded-xl border border-slate-100 hover:border-primary/20 hover:bg-primary/[0.02] transition-all flex items-center justify-between"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-slate-700">
                    {condition.data.code?.text || 'Pathologie inconnue'}
                  </span>
                  <div>{getStatusBadge(status)}</div>
                </div>
                
                {status === 'active' && (
                  <button 
                    onClick={() => handleResolve(condition)}
                    className="p-2 text-slate-300 hover:text-green-500 hover:bg-green-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                    title="Marquer comme résolu"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
