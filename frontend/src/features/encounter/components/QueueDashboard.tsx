import React, { useState } from 'react';
import { useEncounters, useUpdateEncounterStatus } from '../../../hooks/useEncounters';
import { usePatientStore } from '../../../stores/patientStore';
import { AddEncounterModal } from './AddEncounterModal';
import { Plus, Clock, Play, CheckCircle2, XCircle, Activity, LayoutDashboard, UserPlus, Users } from 'lucide-react';
import type { FhirEncounter } from '../../../types/fhir';
import { fhirApi } from '../../../services/api/fhir';
import { useQuery } from '@tanstack/react-query';

interface QueueDashboardProps {
  onStartConsultation: (encounter: FhirEncounter) => void;
}

export function QueueDashboard({ onStartConsultation }: QueueDashboardProps) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { data: encounters, isLoading } = useEncounters();
  const updateStatus = useUpdateEncounterStatus();
  const { setCurrentPatient } = usePatientStore();

  const handleStatusChange = (id: string, status: string) => {
    updateStatus.mutate({ id, status });
  };

  const startConsultation = async (encounter: FhirEncounter) => {
    // 1. Mark as in-progress
    if (encounter.data.status !== 'in-progress') {
      await updateStatus.mutateAsync({ id: encounter.id, status: 'in-progress' });
    }
    
    // 2. Fetch patient and set in store
    try {
      // Assuming encounter.patient is the patient ID
      const patientData = await fhirApi.getPatient(encounter.patient as string);
      setCurrentPatient(patientData);
      onStartConsultation(encounter);
    } catch (err) {
      console.error("Failed to load patient", err);
    }
  };

  // Status badge config
  const statusConfig = {
    planned: { colors: 'bg-slate-100 text-slate-600 border-slate-200', icon: Clock, label: 'Programmé' },
    arrived: { colors: 'bg-amber-100 text-amber-700 border-amber-200', icon: Activity, label: 'En attente' },
    'in-progress': { colors: 'bg-blue-100 text-blue-700 border-blue-200', icon: Play, label: 'En consultation' },
    finished: { colors: 'bg-green-100 text-green-700 border-green-200', icon: CheckCircle2, label: 'Clôturé' },
    cancelled: { colors: 'bg-red-100 text-red-700 border-red-200', icon: XCircle, label: 'Annulé' }
  };

  // Extract patient fetcher component to avoid complex hooks in loop
  const PatientName = ({ patientId }: { patientId: string }) => {
    const { data } = useQuery({
      queryKey: ['patient', patientId],
      queryFn: () => fhirApi.getPatient(patientId)
    });
    
    if (!data) return <span className="text-slate-400 italic">Chargement...</span>;
    const name = data.data.name?.[0];
    return <span className="font-bold text-slate-800">{name?.given?.join(' ')} {name?.family?.toUpperCase()}</span>;
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <LayoutDashboard className="w-6 h-6 text-primary" />
            File d'attente
          </h1>
          <p className="text-slate-500 mt-1">Gérez le flux des patients et les statuts des consultations.</p>
        </div>
        
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white font-medium rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
        >
          <UserPlus className="w-4 h-4" />
          Nouveau
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="clean-canvas p-6 bg-primary/5 border-primary/10">
          <h3 className="font-bold text-primary mb-2 text-sm uppercase tracking-widest">En consultation</h3>
          <p className="text-4xl font-black text-primary tracking-tighter">
            {encounters?.filter(e => e.data.status === 'in-progress').length || 0}
          </p>
        </div>
        <div className="clean-canvas p-6">
          <h3 className="font-bold text-slate-500 mb-2 text-sm uppercase tracking-widest">En attente</h3>
          <p className="text-4xl font-black text-slate-700 tracking-tighter">
            {encounters?.filter(e => e.data.status === 'arrived').length || 0}
          </p>
        </div>
        <div className="clean-canvas p-6">
          <h3 className="font-bold text-slate-500 mb-2 text-sm uppercase tracking-widest">Programmés</h3>
          <p className="text-4xl font-black text-slate-700 tracking-tighter">
            {encounters?.filter(e => e.data.status === 'planned').length || 0}
          </p>
        </div>
        <div className="clean-canvas p-6">
          <h3 className="font-bold text-green-600 mb-2 text-sm uppercase tracking-widest">Clôturés</h3>
          <p className="text-4xl font-black text-green-700 tracking-tighter">
            {encounters?.filter(e => e.data.status === 'finished').length || 0}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex-1 flex flex-col overflow-hidden">
        <div className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-slate-100 bg-slate-50 font-bold text-slate-500 text-sm tracking-wider uppercase">
          <div className="col-span-3">Patient</div>
          <div className="col-span-2">Statut</div>
          <div className="col-span-3">Date de création</div>
          <div className="col-span-4 text-right">Actions</div>
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          {isLoading && (
            <div className="flex justify-center p-8">
              <Activity className="w-8 h-8 text-primary animate-pulse" />
            </div>
          )}
          
          {encounters?.map((encounter) => {
            const statusParams = statusConfig[encounter.data.status] || statusConfig.planned;
            const StatusIcon = statusParams.icon;

            return (
              <div key={encounter.id} className="grid grid-cols-12 gap-4 px-4 py-4 items-center bg-white rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 mb-1 group">
                <div className="col-span-3">
                  <PatientName patientId={encounter.patient as string} />
                </div>
                
                <div className="col-span-2">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${statusParams.colors}`}>
                    <StatusIcon className="w-3.5 h-3.5" />
                    {statusParams.label}
                  </span>
                </div>
                
                <div className="col-span-3 text-slate-500 text-sm font-medium">
                  {new Date(encounter.created_at).toLocaleString('fr-FR')}
                </div>
                
                <div className="col-span-4 flex items-center justify-end gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                  <select 
                    value={encounter.data.status}
                    onChange={(e) => handleStatusChange(encounter.id, e.target.value)}
                    className="text-sm bg-white border border-slate-200 rounded-lg px-2 py-1.5 font-medium text-slate-600 focus:ring-2 focus:ring-primary/20 outline-none"
                  >
                    <option value="planned">Programmé</option>
                    <option value="arrived">Présent (En attente)</option>
                    <option value="in-progress">En cours</option>
                    <option value="finished">Clôturé</option>
                    <option value="cancelled">Annulé</option>
                  </select>

                  <button 
                    onClick={() => startConsultation(encounter)}
                    className="p-1.5 ml-2 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-lg transition-colors"
                    title="Démarrer la consultation"
                  >
                    <Play className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}

          {!isLoading && encounters?.length === 0 && (
            <div className="text-center p-12 text-slate-500">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-100">
                <Users className="w-8 h-8 text-slate-300" />
              </div>
              <p className="font-medium text-lg text-slate-700">Aucun patient dans la file</p>
              <p className="mt-1">Ajoutez un patient pour commencer la journée.</p>
            </div>
          )}
        </div>
      </div>

      <AddEncounterModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
    </div>
  );
}
