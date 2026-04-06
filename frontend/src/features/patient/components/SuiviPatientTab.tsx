import React, { useState, useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { fhirApi } from '../../../services/api/fhir';
import { usePatientStore } from '../../../stores/patientStore';
import { Brain, Save, Sparkles, CheckCircle2, AlertCircle, Send, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';

interface SuiviPatientTabProps {
  encounterId: string;
}

export const SuiviPatientTab: React.FC<SuiviPatientTabProps> = ({ encounterId }) => {
  const { currentPatient } = usePatientStore();
  const queryClient = useQueryClient();
  
  const [summary, setSummary] = useState<string>('');
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [notificationStatus, setNotificationStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [magicToken, setMagicToken] = useState<string | null>(null);

  // Initialize from existing data if available
  useEffect(() => {
    if (currentPatient) {
      // Find the current encounter from patient encounters list (or we can pass it if we have it globally)
      // Since we don't have encounter data directly mapped to patient store extension for this,
      // We will assume `generateEncounterSummary` is used to get the fresh one, or we could fetch it.
      // For MVP, we'll just allow generating it on demand.
    }
  }, [currentPatient]);

  const generateMutation = useMutation({
    mutationFn: () => fhirApi.generateEncounterSummary(encounterId),
    onSuccess: (data) => {
      setSummary(data.summary);
      setIsEditing(true);
      setIsSaved(false);
    }
  });

  const saveMutation = useMutation({
    mutationFn: (text: string) => fhirApi.saveEncounterSummary(encounterId, text),
    onSuccess: () => {
      setIsEditing(false);
      setIsSaved(true);
      setNotificationStatus('idle'); // Reset notification status
      queryClient.invalidateQueries({ queryKey: ['encounters'] });
    }
  });

  const notifyMutation = useMutation({
    mutationFn: () => fhirApi.sendPatientNotification(encounterId),
    onSuccess: (data) => {
      setNotificationStatus('sent');
      setMagicToken(data.token);
    }
  });

  return (
    <div className="flex flex-col h-full bg-slate-50 space-y-6">
      <div className="bg-white border-b border-slate-200 px-8 py-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Suivi Patient & Communication</h2>
            <p className="text-sm text-slate-500">Plan d'action simplifié validé par le médecin (Medicine-in-the-Loop)</p>
          </div>
        </div>
      </div>

      <div className="flex-1 px-8 pb-8 max-w-4xl max-h-screen overflow-y-auto">
        {generateMutation.isError && (
          <div className="flex flex-col items-center justify-center p-6 bg-red-50 border border-red-200 rounded-2xl mb-6 mt-4">
            <AlertCircle className="w-8 h-8 text-red-500 mb-2" />
            <p className="text-red-700 font-medium">Une erreur est survenue lors de la génération.</p>
            <p className="text-red-500 text-sm mt-1">{generateMutation.error?.message}</p>
          </div>
        )}

        {!summary && !generateMutation.isPending && !isSaved && (
          <div className="flex flex-col items-center justify-center py-16 px-4 bg-white border border-slate-200 border-dashed rounded-3xl text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
              <Brain className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-700 mb-2">Générer le résumé patient</h3>
            <p className="text-slate-500 max-w-md mb-6">
              L'Agent IA va analyser le SOAP et les prescriptions pour rédiger un condensé simple et clair destiné au patient.
            </p>
            <button
              onClick={() => generateMutation.mutate()}
              className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition shadow-lg shadow-indigo-600/20"
            >
              <Sparkles className="w-5 h-5" />
              Générer avec l'Agent IA
            </button>
          </div>
        )}

        {generateMutation.isPending && (
          <div className="flex flex-col items-center justify-center py-20 px-4 bg-white/50 border border-indigo-100 rounded-3xl text-center shadow-inner">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-indigo-500 rounded-full blur-xl opacity-20 animate-pulse" />
              <Brain className="relative w-12 h-12 text-indigo-600 animate-bounce" />
            </div>
            <p className="font-semibold text-indigo-900">L'Agent IA rédige le plan d'action...</p>
            <p className="text-sm text-indigo-600/70 mt-2">Synthèse et vulgarisation médicale en cours.</p>
          </div>
        )}

        {(summary || isSaved) && !generateMutation.isPending && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white rounded-3xl border shadow-xl shadow-slate-200/50 overflow-hidden ${
              isSaved ? 'border-green-200 ring-4 ring-green-50' : 'border-indigo-100'
            }`}
          >
            <div className={`px-6 py-4 border-b flex items-center justify-between ${
              isSaved ? 'bg-green-50/50 border-green-100' : 'bg-indigo-50/50 border-indigo-100'
            }`}>
              <div className="flex items-center gap-2">
                {isSaved ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <AlertCircle className="w-5 h-5 text-indigo-600" />}
                <h3 className={`font-semibold ${isSaved ? 'text-green-800' : 'text-indigo-800'}`}>
                  {isSaved ? 'Plan d\'action approuvé et enregistré' : 'Brouillon IA (Relecture exigée)'}
                </h3>
              </div>
              {isSaved && (
                <button
                  onClick={() => { setIsEditing(true); setIsSaved(false); }}
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-800 px-3 py-1 bg-white rounded-lg border border-indigo-100"
                >
                  Modifier
                </button>
              )}
            </div>

            <div className="p-6">
              {isEditing ? (
                <textarea
                  className="w-full h-64 p-4 border border-indigo-100 shadow-inner rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-700 leading-relaxed resize-none"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                />
              ) : (
                <div className="min-h-32 prose prose-slate max-w-none text-slate-700 whitespace-pre-wrap leading-relaxed px-4 py-2 border-l-4 border-slate-200">
                  {summary}
                </div>
              )}
            </div>

            {isEditing && (
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  onClick={() => generateMutation.mutate()}
                  className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-200 rounded-xl transition"
                >
                  Relancer l'IA
                </button>
                <button
                  onClick={() => saveMutation.mutate(summary)}
                  disabled={saveMutation.isPending || !summary}
                  className="flex items-center gap-2 bg-green-500 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-green-600 transition shadow-lg shadow-green-500/20 disabled:opacity-50"
                >
                  {saveMutation.isPending ? 'Enregistrement...' : (
                    <>
                      <Save className="w-4 h-4" />
                      Approuver le contenu
                    </>
                  )}
                </button>
              </div>
            )}
            
            {isSaved && !isEditing && (
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <div>
                  {notificationStatus === 'sent' && (
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-green-600 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Notification envoyée au patient !
                      </span>
                      <span className="text-xs text-slate-500 font-mono mt-1">Token de sécurité : {magicToken}</span>
                    </div>
                  )}
                  {notifyMutation.isError && (
                    <span className="text-sm font-medium text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" /> Échec de l'envoi
                    </span>
                  )}
                </div>
                
                <button
                  onClick={() => notifyMutation.mutate()}
                  disabled={notificationStatus === 'sent' || notifyMutation.isPending}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold transition shadow-lg ${
                    notificationStatus === 'sent' 
                      ? 'bg-slate-200 text-slate-500 shadow-none'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-600/20'
                  }`}
                >
                  {notifyMutation.isPending ? 'Envoi en cours...' : notificationStatus === 'sent' ? 'Déjà Envoyé' : (
                    <>
                      <Smartphone className="w-4 h-4" />
                      Envoyer WhatsApp/SMS
                      <Send className="w-4 h-4 ml-1" />
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};
