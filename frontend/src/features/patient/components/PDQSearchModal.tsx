import { useState } from 'react';
import { X, Search, User, Calendar, Venus, Mars, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchPDQ } from '../../../hooks/usePatients';

interface PDQPatientData {
  firstName: string;
  lastName: string;
  birthDate: string;
  gender: 'male' | 'female' | 'other' | 'unknown';
}

interface PDQSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportPatient: (data: PDQPatientData) => void;
}

export const PDQSearchModal = ({ isOpen, onClose, onImportPatient }: PDQSearchModalProps) => {
  const [searchParams, setSearchParams] = useState({ family: '', given: '' });
  const [activeSearch, setActiveSearch] = useState({ family: '', given: '' });

  const { data: bundle, isLoading, isError } = useSearchPDQ(activeSearch);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveSearch(searchParams);
  };

  const handleImport = (entry: any) => {
    const resource = entry.resource;
    const name = resource.name?.[0] || {};
    const data: PDQPatientData = {
      firstName: name.given?.[0] || '',
      lastName: name.family || '',
      birthDate: resource.birthDate || '',
      gender: resource.gender || 'unknown',
    };
    onImportPatient(data);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
          >
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                  <Search className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Recherche Globale IHE PDQ</h3>
                  <p className="text-xs text-slate-500 font-medium">Interrogation du Master Patient Index (MPI)</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-lg transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto">
              {/* Search Form */}
              <form onSubmit={handleSearch} className="flex gap-4 mb-6">
                <div className="flex-1 space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Nom</label>
                  <input 
                    type="text" 
                    placeholder="ex: Dupont" 
                    value={searchParams.family}
                    onChange={(e) => setSearchParams({ ...searchParams, family: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all font-medium"
                  />
                </div>
                <div className="flex-1 space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Prénom</label>
                  <input 
                    type="text" 
                    placeholder="ex: Jean" 
                    value={searchParams.given}
                    onChange={(e) => setSearchParams({ ...searchParams, given: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all font-medium"
                  />
                </div>
                <div className="flex items-end">
                  <button 
                    type="submit"
                    className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-700 transition-all disabled:opacity-50"
                  >
                    Rechercher
                  </button>
                </div>
              </form>

              {/* Results Area */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-700 border-b pb-2">Résultats de la recherche ({(bundle?.total) || 0})</h4>
                
                {isLoading && (
                  <div className="py-12 flex flex-col items-center justify-center gap-3">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <p className="text-slate-400 text-sm">Interrogation du serveur d'identité...</p>
                  </div>
                )}

                {isError && (
                  <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100 flex items-start gap-3">
                    <X className="w-5 h-5 shrink-0" />
                    <p>Erreur lors de la communication avec le service PDQm.</p>
                  </div>
                )}

                {!isLoading && bundle?.entry && bundle.entry.map((entry: any, index: number) => {
                  const res = entry.resource;
                  const name = res.name?.[0] || {};
                  const identifier = res.identifier?.[0]?.value || 'Non défini';
                  
                  return (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      key={res.id || index}
                      className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all group bg-white flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          res.gender === 'female' ? 'bg-pink-100 text-pink-600' : 
                          res.gender === 'male' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {res.gender === 'female' ? <Venus className="w-6 h-6" /> : 
                           res.gender === 'male' ? <Mars className="w-6 h-6" /> : <User className="w-6 h-6" />}
                        </div>
                        <div>
                          <div className="font-bold text-slate-800 text-lg">
                            {name.given?.join(' ')} <span className="uppercase">{name.family}</span>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-slate-500 mt-1">
                            <span className="flex items-center gap-1 font-mono bg-slate-100 px-2 py-0.5 rounded">
                              INS: {identifier}
                            </span>
                            {res.birthDate && (
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" />
                                {new Date(res.birthDate).toLocaleDateString('fr-FR')}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => handleImport(entry)}
                        className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-600 hover:text-white transition-all border border-blue-200"
                      >
                        <Download className="w-4 h-4" />
                        Importer
                      </button>
                    </motion.div>
                  )
                })}
                
                {!isLoading && (!bundle?.entry || bundle.entry.length === 0) && activeSearch.family && (
                  <div className="py-12 text-center text-slate-400 flex flex-col items-center gap-3">
                    <User className="w-10 h-10 opacity-20" />
                    <p>Aucun patient trouvé correspondant à ces critères.</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
