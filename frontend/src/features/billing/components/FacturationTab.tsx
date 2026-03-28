import React, { useState } from 'react';
import { CreditCard, Calculator, FileText, CheckCircle2, ChevronDown, Search } from 'lucide-react';
import { fhirApi } from '../../../services/api/fhir';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

interface CnamSuggestion {
  code: string;
  label: string;
  tarif: number | null;
  categorie: string;
  justification: string;
}

interface Props {
  encounterId: string;
  patientId: string;
  soapNote: any;
  onSuccess?: () => void;
}

export const FacturationTab: React.FC<Props> = ({ encounterId, patientId, soapNote, onSuccess }) => {
  const queryClient = useQueryClient();
  const [suggestions, setSuggestions] = useState<CnamSuggestion[]>([]);
  const [selectedCode, setSelectedCode] = useState<string>('');
  const [selectedLabel, setSelectedLabel] = useState<string>('');
  const [selectedTarif, setSelectedTarif] = useState<number | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');
  const [chargeItemId, setChargeItemId] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  // Fetch CNAM nomenclature for manual picker
  const { data: nomenclature } = useQuery({
    queryKey: ['cnam-nomenclature'],
    queryFn: () => fhirApi.getCnamNomenclature(),
  });

  const suggestMutation = useMutation({
    mutationFn: () => fhirApi.suggestCotation(encounterId, soapNote),
    onSuccess: (data) => {
      setSuggestions(data.suggestions);
      if (data.suggestions.length > 0) {
        const first = data.suggestions[0];
        setSelectedCode(first.code);
        setSelectedLabel(first.label);
        setSelectedTarif(first.tarif);
      }
    }
  });

  const validateMutation = useMutation({
    mutationFn: async () => {
      if (!selectedCode) throw new Error("Veuillez sélectionner un code de cotation.");

      const chargeItemData = {
        resourceType: 'ChargeItem',
        status: 'billable',
        code: {
          coding: [{ system: 'CNAM-TN', code: selectedCode, display: selectedLabel }]
        },
        factorOverride: selectedTarif,
        subject: { reference: `Patient/${patientId}` },
        context: { reference: `Encounter/${encounterId}` }
      };

      const res = await fhirApi.createChargeItem(patientId, encounterId, chargeItemData);
      setChargeItemId(res.id);
      
      // P2 fix: wrap in try/catch — ChargeItem is already created, don't fail the whole flow
      try {
        await fhirApi.updateEncounterStatus(encounterId, 'finished');
      } catch (e) {
        console.warn('ChargeItem created but Encounter status update failed:', e);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['encounters'] });
      if (onSuccess) onSuccess();
    }
  });

  const selectCnamCode = (code: string, label: string, tarif: number | null) => {
    setSelectedCode(code);
    setSelectedLabel(label);
    setSelectedTarif(tarif);
    setShowPicker(false);
    setSearchFilter('');
  };

  // Filter nomenclature items by search
  const filteredConsultations = nomenclature?.consultations?.filter((c: any) =>
    c.label.toLowerCase().includes(searchFilter.toLowerCase()) || c.code.toLowerCase().includes(searchFilter.toLowerCase())
  ) || [];

  const filteredActes = nomenclature?.actes_hospitalisation?.filter((a: any) =>
    a.label.toLowerCase().includes(searchFilter.toLowerCase()) || a.code.toLowerCase().includes(searchFilter.toLowerCase())
  ) || [];

  // P5 fix: expose lettres_cles in picker
  const filteredLettresCles = nomenclature?.lettres_cles?.filter((l: any) =>
    l.label.toLowerCase().includes(searchFilter.toLowerCase()) || l.code.toLowerCase().includes(searchFilter.toLowerCase())
  ) || [];

  return (
    <div className="flex-1 overflow-y-auto p-8 max-w-2xl mx-auto w-full space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Facturation & Cotation CNAM</h2>
          <p className="text-sm text-slate-500 mt-1">Nomenclature officielle CNAM Tunisie — tarifs conventionnels.</p>
        </div>
        <button
          onClick={() => suggestMutation.mutate()}
          disabled={suggestMutation.isPending || validateMutation.isPending}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white hover:bg-primary/90 transition-colors rounded-lg font-medium text-sm disabled:opacity-50 shadow-lg shadow-primary/20"
        >
          {suggestMutation.isPending ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Calculator className="w-4 h-4" />
          )}
          Suggérer (IA)
        </button>
      </div>

      {/* Error states */}
      {suggestMutation.isError && (
        <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">
          Impossible de contacter l'Agent Administratif. Veuillez vérifier votre connexion.
        </div>
      )}

      {validateMutation.isError && (
        <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">
          Erreur lors de la validation de la cotation.
        </div>
      )}

      {validateMutation.isSuccess && chargeItemId && (
        <div className="p-4 bg-green-50 rounded-lg border border-green-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-2 text-green-700 font-medium h-fit">
            <CheckCircle2 className="w-5 h-5 text-green-500" />
            Cotation validée et facture générée.
          </div>
          <button
            onClick={async () => {
              try {
                setIsDownloading(true);
                const blob = await fhirApi.downloadChargeItemPdf(chargeItemId);
                const url = window.URL.createObjectURL(new Blob([blob]));
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', `feuille_de_soins_${chargeItemId}.pdf`);
                document.body.appendChild(link);
                link.click();
                link.parentNode?.removeChild(link);
              } catch (e) {
                console.error("Failed to download PDF", e);
                alert("Erreur lors de la génération du PDF.");
              } finally {
                setIsDownloading(false);
              }
            }}
            disabled={isDownloading}
            className="flex items-center justify-center gap-2 px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors font-semibold shadow-sm disabled:opacity-50"
          >
            {isDownloading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <FileText className="w-4 h-4" />
            )}
            {isDownloading ? 'Génération...' : 'Télécharger Feuille de Soins (PDF)'}
          </button>
        </div>
      )}

      {/* AI Suggestions */}
      {suggestions.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider">Suggestions CNAM</h3>
          {suggestions.map((s, i) => (
            <div
              key={i}
              onClick={() => selectCnamCode(s.code, s.label, s.tarif)}
              className={`cotation-suggestion-card p-5 bg-white border-2 rounded-xl shadow-sm hover:border-primary cursor-pointer transition-all relative overflow-hidden group ${selectedCode === s.code ? 'border-primary ring-2 ring-primary/20 bg-primary/5' : 'border-primary/20'}`}
            >
              <div className="absolute top-0 right-0 p-4">
                <div className={`p-1.5 rounded-full ${selectedCode === s.code ? 'text-primary' : 'text-slate-300'}`}>
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${selectedCode === s.code ? 'bg-primary/20' : 'bg-primary/10'}`}>
                  <CreditCard className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline gap-3">
                    <span className="text-lg font-bold text-slate-900 font-mono">{s.code}</span>
                    {s.tarif != null && (
                      <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                        {s.tarif.toFixed(3)} DT
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-slate-700 mt-0.5">{s.label}</p>
                  <p className="text-xs text-slate-500 mt-1.5 italic border-l-2 border-slate-200 pl-2">
                    {s.justification}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Manual CNAM Code Picker */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-md font-semibold text-slate-800">Sélection manuelle — Code CNAM</h3>

        {/* Selected Code Display */}
        {selectedCode && (
          <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/20">
            <CreditCard className="w-5 h-5 text-primary" />
            <div className="flex-1">
              <span className="font-mono font-bold text-slate-900">{selectedCode}</span>
              <span className="text-sm text-slate-600 ml-2">{selectedLabel}</span>
            </div>
            {selectedTarif != null && (
              <span className="text-sm font-bold text-emerald-600">{selectedTarif.toFixed(3)} DT</span>
            )}
          </div>
        )}

        {/* Picker Toggle */}
        <button
          onClick={() => setShowPicker(!showPicker)}
          disabled={validateMutation.isPending || validateMutation.isSuccess}
          className="w-full flex items-center justify-between px-4 py-3 border border-slate-300 rounded-lg hover:border-primary transition-colors disabled:opacity-50"
        >
          <span className="text-sm text-slate-600">
            {selectedCode ? 'Changer le code' : 'Choisir un code CNAM...'}
          </span>
          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showPicker ? 'rotate-180' : ''}`} />
        </button>

        {/* Picker Dropdown */}
        {showPicker && nomenclature && (
          <div className="border border-slate-200 rounded-lg max-h-80 overflow-y-auto">
            {/* Search */}
            <div className="sticky top-0 bg-white p-3 border-b border-slate-100">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  placeholder="Rechercher un code ou libellé..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-primary focus:border-primary"
                  autoFocus
                />
              </div>
            </div>

            {/* Consultations Group */}
            {filteredConsultations.length > 0 && (
              <div>
                <div className="px-3 py-2 bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wider sticky top-14">
                  Consultations
                </div>
                {filteredConsultations.map((c: any) => (
                  <button
                    key={c.code}
                    onClick={() => selectCnamCode(c.code, c.label, c.tarif)}
                    className={`w-full text-left px-4 py-3 hover:bg-primary/5 transition-colors border-b border-slate-50 flex items-center justify-between ${selectedCode === c.code ? 'bg-primary/10' : ''}`}
                  >
                    <div>
                      <span className="font-mono text-sm font-bold text-slate-800">{c.code}</span>
                      <span className="text-sm text-slate-600 ml-2">{c.label}</span>
                    </div>
                    <span className="text-sm font-semibold text-emerald-600">{c.tarif.toFixed(3)} DT</span>
                  </button>
                ))}
              </div>
            )}

            {/* Actes Hospitalisation Group */}
            {filteredActes.length > 0 && (
              <div>
                <div className="px-3 py-2 bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wider sticky top-14">
                  Actes d'hospitalisation
                </div>
                {filteredActes.map((a: any) => (
                  <button
                    key={a.code}
                    onClick={() => selectCnamCode(a.code, a.label, a.tfr_total)}
                    className={`w-full text-left px-4 py-3 hover:bg-primary/5 transition-colors border-b border-slate-50 flex items-center justify-between ${selectedCode === a.code ? 'bg-primary/10' : ''}`}
                  >
                    <div>
                      <span className="font-mono text-xs font-bold text-slate-800">{a.code}</span>
                      <span className="text-sm text-slate-600 ml-2">{a.label}</span>
                      <span className="text-xs text-slate-400 ml-1">({a.specialite})</span>
                    </div>
                    {a.tfr_total != null && (
                      <span className="text-sm font-semibold text-emerald-600 shrink-0">{a.tfr_total.toFixed(3)} DT</span>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* P5 fix: Lettres Clés Group */}
            {filteredLettresCles.length > 0 && (
              <div>
                <div className="px-3 py-2 bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wider sticky top-14">
                  Lettres Clés
                </div>
                {filteredLettresCles.map((l: any) => (
                  <button
                    key={l.code}
                    onClick={() => selectCnamCode(l.code, l.label, l.tarif_unitaire)}
                    className={`w-full text-left px-4 py-3 hover:bg-primary/5 transition-colors border-b border-slate-50 flex items-center justify-between ${selectedCode === l.code ? 'bg-primary/10' : ''}`}
                  >
                    <div>
                      <span className="font-mono text-sm font-bold text-slate-800">{l.code}</span>
                      <span className="text-sm text-slate-600 ml-2">{l.label}</span>
                    </div>
                    {l.tarif_unitaire != null && (
                      <span className="text-sm font-semibold text-emerald-600 shrink-0">{l.tarif_unitaire.toFixed(3)} DT/unité</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Validate Button */}
      {selectedCode && (
        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={() => validateMutation.mutate()}
            disabled={validateMutation.isPending || validateMutation.isSuccess || !selectedCode}
            className="px-6 py-2.5 bg-slate-900 text-white font-medium rounded-lg text-sm hover:bg-slate-800 disabled:opacity-50 transition-colors shadow-lg shadow-slate-900/20 flex items-center gap-2"
          >
            {validateMutation.isPending && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
            {validateMutation.isSuccess ? "Validé ✓" : "Valider la cotation"}
          </button>
        </div>
      )}

      {/* Empty state */}
      {suggestions.length === 0 && !suggestMutation.isPending && !selectedCode && (
        <div className="flex flex-col items-center justify-center py-16 text-slate-400 border-2 border-dashed border-slate-200 rounded-xl">
          <FileText className="w-12 h-12 mb-4 text-slate-300" />
          <p className="text-center">Cliquez sur « Suggérer (IA) » ou sélectionnez manuellement un code CNAM.</p>
        </div>
      )}
    </div>
  );
};
