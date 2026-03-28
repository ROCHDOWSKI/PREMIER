import { useState } from 'react';
import { Search, Plus, User, ArrowRight, Globe } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { fhirApi } from '../../../services/api/fhir';
import type { FhirPatient } from '../../../types/fhir';

interface PatientListProps {
  onSelectPatient: (patient: FhirPatient) => void;
  onNewPatient: () => void;
  onPDQSearch: () => void;
}

export const PatientList = ({ onSelectPatient, onNewPatient, onPDQSearch }: PatientListProps) => {
  const [searchTerm, setSearchTerm] = useState('');

  const { data: patients, isLoading } = useQuery({
    queryKey: ['patients', searchTerm],
    queryFn: () => searchTerm ? fhirApi.searchPatients(searchTerm) : fhirApi.getPatients(),
  });

  const formatPatientName = (patient: FhirPatient) => {
    const name = patient.data.name?.[0];
    if (!name) return 'Patient Inconnu';
    return `${name.given?.join(' ')} ${name.family?.toUpperCase()}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Base Patients</h1>
        <div className="flex gap-3">
          <button 
            onClick={onPDQSearch}
            className="px-4 py-2 bg-white text-slate-700 font-medium rounded-lg shadow-sm flex items-center gap-2 hover:bg-slate-50 border border-slate-200 transition-all"
          >
            <Globe className="w-4 h-4" />
            Recherche PDQ
          </button>
          <button 
            onClick={onNewPatient}
            className="px-4 py-2 bg-primary text-white font-medium rounded-lg shadow-lg shadow-primary/20 flex items-center gap-2 hover:bg-primary/90 transition-all"
          >
            <Plus className="w-4 h-4" />
            Nouveau Patient
          </button>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input 
          type="text" 
          placeholder="Rechercher par nom, prénom ou IPP..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all shadow-sm"
        />
      </div>

      {isLoading ? (
        <div className="py-20 flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="text-slate-400 text-sm font-medium">Chargement des dossiers...</p>
        </div>
      ) : (
        <div className="clean-canvas">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Identité du Patient</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Date de Naissance</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Sexe</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {patients?.map((patient) => (
                  <tr 
                    key={patient.id} 
                    className="hover:bg-slate-50/50 transition-colors cursor-pointer group"
                    onClick={() => onSelectPatient(patient)}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                          <User className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">{formatPatientName(patient)}</span>
                          <span className="text-[10px] text-slate-400 font-mono">{patient.id.split('-')[0]}...</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {patient.data.birthDate ? new Date(patient.data.birthDate).toLocaleDateString('fr-FR') : 'Non renseignée'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                        patient.data.gender === 'male' ? 'bg-blue-50 text-blue-600' : 
                        patient.data.gender === 'female' ? 'bg-pink-50 text-pink-600' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {patient.data.gender || 'Inconnu'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
                {patients?.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center gap-2 text-slate-400">
                        <Search className="w-8 h-8 opacity-20" />
                        <p className="italic">Aucun patient ne correspond à votre recherche.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
