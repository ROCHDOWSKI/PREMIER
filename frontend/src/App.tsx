import { useState } from 'react';
import { 
  Mic, 
  MicOff, 
  Pause, 
  Play, 
  CheckCircle2, 
  History, 
  FileText, 
  Search,
  Users,
  LayoutDashboard,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePatientStore } from './stores/patientStore';
import type { FhirPatient } from './types/fhir';

// Components
import { PatientList } from './features/patient/components/PatientList';
import { CreatePatientModal } from './features/patient/components/CreatePatientModal';
import { PDQSearchModal } from './features/patient/components/PDQSearchModal';
import { ConditionsPanel } from './features/patient/components/ConditionsPanel';
import { AllergiesPanel } from './features/patient/components/AllergiesPanel';
import { InsurancePanel } from './features/patient/components/InsurancePanel';
import { QueueDashboard } from './features/encounter/components/QueueDashboard';
import { FacturationTab } from './features/billing/components/FacturationTab';
import { SuiviPatientTab } from './features/patient/components/SuiviPatientTab';

// --- Types ---
interface TranscriptToken {
  id: string;
  text: string;
  timestamp: Date;
  speaker: 'doctor' | 'patient';
}

interface SoapNote {
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
}

const MOCK_TRANSCRIPT: TranscriptToken[] = [
  { id: '1', text: "Bonjour Monsieur Jean, comment allez-vous aujourd'hui ?", timestamp: new Date(), speaker: 'doctor' },
  { id: '2', text: "Bonjour docteur. Ça va moyen, j'ai une toux qui persiste depuis quatre jours.", timestamp: new Date(), speaker: 'patient' },
  { id: '3', text: "D'accord, est-ce qu'elle est plutôt sèche ou grasse ?", timestamp: new Date(), speaker: 'doctor' },
  { id: '4', text: "Plutôt sèche, et j'ai un peu de fièvre le soir, autour de 38.5.", timestamp: new Date(), speaker: 'patient' },
];

function App() {
  const { currentPatient, setCurrentPatient } = usePatientStore();
  const [view, setView] = useState<'dashboard' | 'consultation' | 'patients'>('dashboard');
  const [consultationTab, setConsultationTab] = useState<'soap' | 'facturation' | 'suivi'>('soap');
  const [isPatientModalOpen, setIsPatientModalOpen] = useState(false);
  const [isPDQModalOpen, setIsPDQModalOpen] = useState(false);
  const [pdqInitialData, setPdqInitialData] = useState<any>(null);
  const [activeEncounterId, setActiveEncounterId] = useState<string | null>(null);
  
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [transcript] = useState<TranscriptToken[]>(MOCK_TRANSCRIPT);
  const [soap] = useState<SoapNote>({
    subjective: "Patient rapportant une toux sèche persistante depuis 4 jours.",
    objective: "Examen clinique à venir.",
    assessment: "Probable bronchite aiguë.",
    plan: "Vérifier les constantes."
  });

  // Dashboard Stats Query


  const toggleRecording = () => {
    setIsRecording(!isRecording);
    setIsPaused(false);
  };

  const handleSelectPatient = (patient: FhirPatient) => {
    setCurrentPatient(patient);
    setView('consultation');
  };

  const formatPatientName = (patient: FhirPatient) => {
    const name = patient.data.name?.[0];
    if (!name) return 'Patient Inconnu';
    return `${name.given?.join(' ')} ${name.family?.toUpperCase()}`;
  };

  return (
    <div className="flex flex-col h-screen bg-white font-sans text-foreground overflow-hidden">
      {/* --- Top Global Navigation --- */}
      <header className="h-16 border-b border-slate-100 flex items-center justify-between px-6 bg-white shrink-0">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <span className="font-bold text-lg">D</span>
            </div>
            <span className="font-semibold text-xl tracking-tight">DMI-MP</span>
          </div>
          
          <nav className="flex items-center gap-1">
            <button 
              onClick={() => setView('dashboard')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${view === 'dashboard' ? 'text-primary bg-primary/5' : 'text-slate-500 hover:text-slate-900'}`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </button>
            <button 
              onClick={() => setView('patients')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${view === 'patients' ? 'text-primary bg-primary/5' : 'text-slate-500 hover:text-slate-900'}`}
            >
              <Users className="w-4 h-4" />
              Patients
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Rechercher..." 
              className="pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-64 transition-all"
            />
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-100 overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User avatar" />
          </div>
        </div>
      </header>

      {/* --- Sub-Header / Current Context --- */}
      {view === 'consultation' && currentPatient && (
        <div className="h-14 border-b border-slate-100 flex items-center justify-between px-6 bg-white shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <h2 className="font-semibold text-lg text-slate-900">{formatPatientName(currentPatient)}</h2>
              <span className="text-slate-400 text-sm">{currentPatient.data.birthDate ? `${new Date().getFullYear() - new Date(currentPatient.data.birthDate).getFullYear()} ans` : ''} • {currentPatient.data.gender}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-slate-400 text-sm mr-4">
              <History className="w-4 h-4" />
              <span>Dernière visite: 12 Fév 2024</span>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 transition-colors rounded-lg font-medium text-slate-700 text-sm">
              <FileText className="w-4 h-4" />
              Historique
            </button>
          </div>
        </div>
      )}

      {/* --- Main Workspace --- */}
      <main className="flex flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          {view === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex-1 p-8 overflow-y-auto"
            >
              <QueueDashboard onStartConsultation={(enc) => {
                setActiveEncounterId(enc.id);
                setView('consultation');
              }} />
            </motion.div>
          )}

          {view === 'patients' && (
            <motion.div 
              key="patients"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 p-8 overflow-y-auto"
            >
              <PatientList 
                onSelectPatient={handleSelectPatient}
                onNewPatient={() => {
                  setPdqInitialData(null);
                  setIsPatientModalOpen(true);
                }}
                onPDQSearch={() => setIsPDQModalOpen(true)}
              />
            </motion.div>
          )}

          {view === 'consultation' && currentPatient && (
            <motion.div 
              key="consultation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex overflow-hidden"
            >
              {/* RIGHT PANEL: Scribe Transcription Brute */}
              <section className="w-[30%] bg-slate-50 border-r border-slate-100 flex flex-col overflow-hidden relative order-1">
                <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-slate-300'}`} />
                    <h3 className="font-semibold text-slate-700">Agent Scribe</h3>
                  </div>
                  {isRecording && (
                    <span className="text-slate-400 text-xs font-mono tracking-tighter">00:04:12</span>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
                  {transcript.map((msg) => (
                    <div key={msg.id} className={`flex flex-col ${msg.speaker === 'doctor' ? 'items-start' : 'items-start pl-4 border-l-2 border-slate-200'}`}>
                      <span className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${msg.speaker === 'doctor' ? 'text-primary' : 'text-slate-400'}`}>
                        {msg.speaker === 'doctor' ? 'Médecin' : 'Patient'}
                      </span>
                      <p className={`text-sm leading-relaxed ${msg.speaker === 'doctor' ? 'text-slate-700' : 'text-slate-600 italic'}`}>
                        {msg.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="p-6 bg-slate-50/80 backdrop-blur shrink-0 border-t border-slate-100 flex flex-col items-center gap-4">
                  <div className="flex items-center justify-center gap-6">
                    <button onClick={() => setIsPaused(!isPaused)} disabled={!isRecording} className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                      {isPaused ? <Play className="w-5 h-5 fill-current" /> : <Pause className="w-5 h-5 fill-current" />}
                    </button>
                    <button onClick={toggleRecording} className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${isRecording ? 'bg-red-500 shadow-xl shadow-red-200 hover:bg-red-600' : 'bg-primary shadow-xl shadow-primary/20 hover:bg-primary/90'}`}>
                      {isRecording ? <MicOff className="w-8 h-8 text-white" /> : <Mic className="w-8 h-8 text-white" />}
                    </button>
                    <div className="w-10 h-10" />
                  </div>
                </div>
              </section>

              {/* CENTER PANEL: Dossier SOAP Structuré ou Facturation */}
              <section className="flex-1 bg-white flex flex-col overflow-hidden border-r border-slate-100 order-2">
                <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center">
                        <FileText className="w-4 h-4 text-amber-600" />
                      </div>
                      <h3 className="font-semibold text-slate-800 text-lg">Suite de Soins</h3>
                    </div>
                    
                    <nav className="flex items-center gap-2 pl-6 border-l border-slate-200">
                      <button 
                        onClick={() => setConsultationTab('soap')}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${consultationTab === 'soap' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-100'}`}
                      >
                        Note SOAP
                      </button>
                      <button 
                        onClick={() => setConsultationTab('facturation')}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${consultationTab === 'facturation' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-100'}`}
                      >
                        Facturation
                      </button>
                      <button 
                        onClick={() => setConsultationTab('suivi')}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${consultationTab === 'suivi' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-100'}`}
                      >
                        Suivi Patient
                      </button>
                    </nav>
                  </div>
                  
                  {consultationTab === 'soap' && (
                    <button className="px-4 py-2 bg-primary text-white font-medium rounded-lg text-sm shadow-lg flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Valider
                    </button>
                  )}
                </div>

                {consultationTab === 'soap' ? (
                  <div className="flex-1 overflow-y-auto p-8 max-w-2xl mx-auto w-full space-y-10">
                    <section>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-6 h-6 bg-slate-100 rounded text-[10px] font-bold flex items-center justify-center text-slate-500">S</span>
                        <h4 className="font-bold text-slate-900 tracking-tight">Subjectif</h4>
                      </div>
                      <div className="p-4 rounded-xl border border-slate-100 bg-white hover:border-primary/20 transition-all cursor-text italic text-slate-600">
                        {soap.subjective}
                      </div>
                    </section>
                    <section>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-6 h-6 bg-slate-100 rounded text-[10px] font-bold flex items-center justify-center text-slate-500">O</span>
                        <h4 className="font-bold text-slate-900 tracking-tight">Objectif</h4>
                      </div>
                      <div className="p-4 rounded-xl border border-slate-100 bg-white hover:border-primary/20 transition-all cursor-text italic text-slate-600">
                        {soap.objective}
                      </div>
                    </section>
                    <section>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-6 h-6 bg-slate-100 rounded text-[10px] font-bold flex items-center justify-center text-slate-500">A</span>
                        <h4 className="font-bold text-slate-900 tracking-tight">Analyse</h4>
                      </div>
                      <div className="p-4 rounded-xl border border-slate-100 bg-white hover:border-primary/20 transition-all cursor-text italic text-slate-600">
                        {soap.assessment}
                      </div>
                    </section>
                    <section>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-6 h-6 bg-slate-100 rounded text-[10px] font-bold flex items-center justify-center text-slate-500">P</span>
                        <h4 className="font-bold text-slate-900 tracking-tight">Plan</h4>
                      </div>
                      <div className="p-4 rounded-xl border border-slate-100 bg-white hover:border-primary/20 transition-all cursor-text italic text-slate-600">
                        {soap.plan}
                      </div>
                    </section>
                    <div className="text-center py-10 text-slate-300 italic text-sm">Fin de la note structurée.</div>
                  </div>
                ) : consultationTab === 'facturation' ? (
                  <FacturationTab encounterId={activeEncounterId || "mock-encounter-id"} patientId={currentPatient.id} soapNote={soap} />
                ) : (
                  <SuiviPatientTab encounterId={activeEncounterId || "mock-encounter-id"} />
                )}
              </section>

              {/* LEFT PANEL: Patient Medical Summary (Sidebar) */}
              <aside className="w-[20%] bg-white border-r border-slate-100 overflow-y-auto order-0 flex flex-col">
                <div className="p-6 space-y-8">
                  <InsurancePanel />
                  <ConditionsPanel patientId={currentPatient.id} />
                  
                  <AllergiesPanel patientId={currentPatient.id} />
                </div>
              </aside>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <CreatePatientModal 
        isOpen={isPatientModalOpen} 
        onClose={() => {
          setIsPatientModalOpen(false);
          setPdqInitialData(null);
        }}
        initialData={pdqInitialData}
      />
      
      <PDQSearchModal
        isOpen={isPDQModalOpen}
        onClose={() => setIsPDQModalOpen(false)}
        onImportPatient={(data) => {
          setIsPDQModalOpen(false);
          setPdqInitialData(data);
          setIsPatientModalOpen(true);
        }}
      />

      {/* --- Footer / Status Bar --- */}
      <footer className="h-8 border-t border-slate-100 bg-slate-50 flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span>FHIR API Connected</span>
          </div>
        </div>
        <div className="text-[10px] text-slate-400 font-medium italic">
          Zero-Click Medical AI • v0.1.0
        </div>
      </footer>
    </div>
  );
}

export default App;
