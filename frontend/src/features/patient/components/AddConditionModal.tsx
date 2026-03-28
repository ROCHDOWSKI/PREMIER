import { useState, type FormEvent } from 'react';
import { X, Activity, ClipboardList } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCreateCondition } from '../../../hooks/useConditions';
import type { ConditionData } from '../../../types/fhir';

interface AddConditionModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientId: string;
}

export const AddConditionModal = ({ isOpen, onClose, patientId }: AddConditionModalProps) => {
  const createMutation = useCreateCondition();
  const [formData, setFormData] = useState({
    text: '',
    status: 'active' as 'active' | 'resolved' | 'inactive',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    const conditionData: ConditionData = {
      resourceType: 'Condition',
      clinicalStatus: {
        coding: [{ 
          code: formData.status, 
          display: formData.status.charAt(0).toUpperCase() + formData.status.slice(1) 
        }]
      },
      code: {
        text: formData.text,
        coding: [] // Can be expanded with SNOMED/ICD-10 later
      },
      subject: {
        reference: `Patient/${patientId}`
      }
    };

    createMutation.mutate({
      patientId,
      data: conditionData
    }, {
      onSuccess: () => {
        onClose();
        setFormData({ text: '', status: 'active' });
      }
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Activity className="w-4 h-4 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">Nouvel Antécédent</h3>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Libellé de la pathologie</label>
                <div className="relative">
                  <ClipboardList className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    required
                    type="text" 
                    value={formData.text}
                    onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                    placeholder="Ex: Diabète de type 2, Asthme..."
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Statut Clinique</label>
                <div className="flex gap-2">
                  {(['active', 'resolved'] as const).map((s) => (
                    <button 
                      key={s}
                      type="button"
                      onClick={() => setFormData({ ...formData, status: s })}
                      className={`flex-1 py-2 rounded-lg border text-sm font-semibold transition-all ${
                        formData.status === s 
                        ? 'bg-primary/5 border-primary/20 text-primary ring-2 ring-primary/10' 
                        : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {s === 'active' ? 'Actif' : 'Résolu'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-4 py-2.5 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-all"
                >
                  Annuler
                </button>
                <button 
                  type="submit"
                  disabled={createMutation.isPending}
                  className="flex-[2] px-4 py-2.5 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all disabled:opacity-50"
                >
                  {createMutation.isPending ? 'Enregistrement...' : 'Enregistrer'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
