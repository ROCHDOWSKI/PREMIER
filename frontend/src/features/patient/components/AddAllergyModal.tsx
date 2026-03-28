import { useState, type FormEvent } from 'react';
import { X, AlertCircle, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCreateAllergy } from '../../../hooks/useAllergies';
import type { AllergyIntoleranceData } from '../../../types/fhir';

interface AddAllergyModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientId: string;
}

export const AddAllergyModal = ({ isOpen, onClose, patientId }: AddAllergyModalProps) => {
  const createMutation = useCreateAllergy();
  const [formData, setFormData] = useState({
    text: '',
    criticality: 'low' as 'low' | 'high' | 'unable-to-assess',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    const allergyData: AllergyIntoleranceData = {
      resourceType: 'AllergyIntolerance',
      clinicalStatus: {
        coding: [{ code: 'active', display: 'Active' }]
      },
      criticality: formData.criticality,
      code: {
        text: formData.text,
      },
      patient: {
        reference: `Patient/${patientId}`
      }
    };

    createMutation.mutate({
      patientId,
      data: allergyData
    }, {
      onSuccess: () => {
        onClose();
        setFormData({ text: '', criticality: 'low' });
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
                <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">Nouvelle Allergie</h3>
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
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Substance</label>
                <div className="relative">
                  <ShieldAlert className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    required
                    type="text" 
                    value={formData.text}
                    onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                    placeholder="Ex: Pénicilline, Arachides..."
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500/40 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Sévérité (Criticality)</label>
                <div className="flex gap-2">
                  {(['low', 'high', 'unable-to-assess'] as const).map((c) => (
                    <button 
                      key={c}
                      type="button"
                      onClick={() => setFormData({ ...formData, criticality: c })}
                      className={`flex-1 py-2 rounded-lg border text-sm font-semibold transition-all ${
                        formData.criticality === c 
                        ? (c === 'high' ? 'bg-red-50 border-red-200 text-red-600 ring-2 ring-red-100' : 
                           c === 'low' ? 'bg-amber-50 border-amber-200 text-amber-600 ring-2 ring-amber-100' :
                           'bg-slate-100 border-slate-300 text-slate-700 ring-2 ring-slate-200')
                        : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      {c === 'low' ? 'Faible' : c === 'high' ? 'Élevée' : 'Inconnue'}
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
                  className="flex-[2] px-4 py-2.5 bg-red-600 text-white font-bold rounded-xl shadow-lg shadow-red-600/20 hover:bg-red-700 transition-all disabled:opacity-50"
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
