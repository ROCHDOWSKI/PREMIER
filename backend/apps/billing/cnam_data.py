# Nomenclature CNAM Tunisienne — Données de Référence
# Source: Arrêté conjoint MASSTE-MSP / Conventions CNAM
import unicodedata

CONSULTATIONS = [
    {"code": "C_GEN", "label": "Consultation médecin généraliste", "tarif": 30.0, "categorie": "consultation"},
    {"code": "C_SPE", "label": "Consultation médecin spécialiste", "tarif": 45.0, "categorie": "consultation"},
    {"code": "C_PSY", "label": "Consultation psychiatre ou neurologue", "tarif": 50.0, "categorie": "consultation"},
    {"code": "C_DEN", "label": "Consultation médecin dentiste", "tarif": 30.0, "categorie": "consultation"},
    {"code": "C_DEN_SPE", "label": "Consultation médecin dentiste spécialiste", "tarif": 45.0, "categorie": "consultation"},
]

LETTRES_CLES = [
    {"code": "KE", "label": "KE (acte chirurgical)", "bareme": [
        {"condition": "≤ 40", "valeur": 3.0, "unite": "Le KE", "multiplicateur": True},
        {"condition": "40 < KE ≤ 50", "valeur": 135.0, "unite": "L'acte", "multiplicateur": False},
        {"condition": "50 < KE ≤ 60", "valeur": 150.0, "unite": "L'acte", "multiplicateur": False},
        {"condition": "60 < KE ≤ 70", "valeur": 157.5, "unite": "L'acte", "multiplicateur": False},
        {"condition": "70 < KE ≤ 80", "valeur": 165.0, "unite": "L'acte", "multiplicateur": False},
        {"condition": "80 < KE ≤ 90", "valeur": 172.5, "unite": "L'acte", "multiplicateur": False},
        {"condition": "> 90", "valeur": 1.8, "unite": "Le KE", "multiplicateur": True},
    ]},
    {"code": "KC", "label": "KC ambulatoire", "tarif_unitaire": 6.0},
    {"code": "D", "label": "D (acte dentaire)", "tarif_unitaire": 3.0},
    {"code": "Z", "label": "Z (acte radiologie)", "bareme": [
        {"condition": "≤ 25", "valeur": 1.5, "unite": "Le Z"},
        {"condition": "> 25", "valeur": 1.425, "unite": "Le Z"},
    ]},
    {"code": "S", "label": "S (acte spécialisé)", "bareme": [
        {"condition": "= 10", "valeur": 10.0, "unite": "Le S"},
        {"condition": "> 10", "valeur": 9.0, "unite": "Le S"},
    ]},
    {"code": "I", "label": "I (acte infirmier)", "bareme": [
        {"condition": "< 20", "valeur": 20.0, "unite": "Le I"},
        {"condition": "≥ 20", "valeur": 18.0, "unite": "Le I"},
    ]},
    {"code": "E", "label": "E (exploration)", "tarif_unitaire": 6.0},
    {"code": "B", "label": "B (biologie)", "tarif_unitaire": 0.28},
    {"code": "P", "label": "P (prothèse)", "tarif_unitaire": 0.28},
    {"code": "APB", "label": "APB (acte pharmaceutique)", "tarif_unitaire": 1.5},
    {"code": "KINE", "label": "Séance de kinésithérapie", "tarif_unitaire": 11.5},
]

ACTES_HOSPITALISATION = [
    # --- Obstétrique ---
    {"code": "MJC030010", "label": "Accouchement fœtus unique (céphalique)", "specialite": "Obstétrique", "type_hosp": "HC", "tfr_total": 350},
    {"code": "MJC030030", "label": "Accouchement par le siège", "specialite": "Obstétrique", "type_hosp": "HC", "tfr_total": 350},
    {"code": "MJC030020", "label": "Accouchement gémellaire", "specialite": "Obstétrique", "type_hosp": "HC", "tfr_total": 400},
    {"code": "MJC030040", "label": "Accouchement par césarienne", "specialite": "Obstétrique", "type_hosp": "HC", "tfr_total": 700},
    # --- Chirurgie Générale ---
    {"code": "MGC000020", "label": "Hernies et éventrations (simple)", "specialite": "Chirurgie Générale", "type_hosp": "HJ", "tfr_total": 300},
    {"code": "MGE000070", "label": "Cholécystectomie (laparotomie/coelio)", "specialite": "Chirurgie Générale", "type_hosp": "HC", "tfr_total": 700},
    {"code": "MGG000280", "label": "Abcès/fistules intra-sphinctériens", "specialite": "Chirurgie Générale", "type_hosp": "HJ", "tfr_total": 200},
    {"code": "MGG000290", "label": "Abcès/fistules trajet simple", "specialite": "Chirurgie Générale", "type_hosp": "HJ", "tfr_total": 300},
    {"code": "MGG000300", "label": "Abcès/fistules extra-sphinctériens", "specialite": "Chirurgie Générale", "type_hosp": "HC", "tfr_total": 500},
    {"code": "MGG000310", "label": "Hémorroïdes (excision)", "specialite": "Chirurgie Générale", "type_hosp": "HJ", "tfr_total": 200},
    {"code": "MGG000330", "label": "Hémorroïdes circulaires (Milli Morgan)", "specialite": "Chirurgie Générale", "type_hosp": "HJ", "tfr_total": 300},
    {"code": "MGG000380", "label": "Fissure anale (excision/électrocoag)", "specialite": "Chirurgie Générale", "type_hosp": "HJ", "tfr_total": 200},
    {"code": "MGG000390", "label": "Fissure anale (dilatation)", "specialite": "Chirurgie Générale", "type_hosp": "HJ", "tfr_total": 150},
    {"code": "MGD000210", "label": "Colectomie segmentaire", "specialite": "Chirurgie Générale", "type_hosp": "HC", "tfr_total": None},
    {"code": "MGD000220", "label": "Hémicolectomie", "specialite": "Chirurgie Générale", "type_hosp": "HC", "tfr_total": None},
    {"code": "MGD000230", "label": "Colectomie totale (stomie)", "specialite": "Chirurgie Générale", "type_hosp": "HC", "tfr_total": None},
    {"code": "MGD000240", "label": "Colectomie totale (anastomose iléo-rectale)", "specialite": "Chirurgie Générale", "type_hosp": "HC", "tfr_total": None},
    {"code": "MGE000080", "label": "Cholédectomie + drainage biliaire", "specialite": "Chirurgie Générale", "type_hosp": "HC", "tfr_total": None},
    {"code": "MGE000090", "label": "Cholédectomie + anastomose", "specialite": "Chirurgie Générale", "type_hosp": "HC", "tfr_total": None},
    # --- Urologie ---
    {"code": "MHB000140", "label": "Résection endoscopique adénome prostatique", "specialite": "Urologie", "type_hosp": "HC", "tfr_total": 1000},
    {"code": "MIC000030", "label": "Prostatectomie pour adénome", "specialite": "Urologie", "type_hosp": "HC", "tfr_total": 950},
    {"code": "MID000070", "label": "Ectopie testiculaire / varicocèle", "specialite": "Urologie", "type_hosp": "HJ", "tfr_total": 350},
    {"code": "MHB000130", "label": "Résection endoscopique tumeurs vésicales", "specialite": "Urologie", "type_hosp": "HC", "tfr_total": None},
    {"code": "MHF000070", "label": "Cystectomie partielle", "specialite": "Urologie", "type_hosp": "HC", "tfr_total": None},
    {"code": "MHF000080", "label": "Cystectomie totale (uretères à la peau)", "specialite": "Urologie", "type_hosp": "HC", "tfr_total": None},
    {"code": "MHF000090", "label": "Cystectomie totale (urétérostomie cutanée)", "specialite": "Urologie", "type_hosp": "HC", "tfr_total": None},
    {"code": "MHF000100", "label": "Cystectomie totale (greffon intestinal)", "specialite": "Urologie", "type_hosp": "HC", "tfr_total": None},
    # --- Orthopédie ---
    {"code": "MAB030210", "label": "Fracture col du fémur (ostéosynthèse)", "specialite": "Orthopédie", "type_hosp": "HC", "tfr_total": 1400},
    {"code": "MAD030380", "label": "Fracture col du fémur (prothèse céphalique)", "specialite": "Orthopédie", "type_hosp": "HC", "tfr_total": 1400},
    {"code": "MAD030420", "label": "Fracture col du fémur (prothèse totale hanche)", "specialite": "Orthopédie", "type_hosp": "HC", "tfr_total": 1700},
    # --- ORL ---
    {"code": "MCD030040", "label": "Drainage transtympanique (otite séreuse)", "specialite": "ORL", "type_hosp": "HJ", "tfr_total": 200},
    {"code": "MCD030090", "label": "Myringoplastie simple", "specialite": "ORL", "type_hosp": "HC", "tfr_total": 500},
    {"code": "MCF040010", "label": "Adénoïdectomie", "specialite": "ORL", "type_hosp": "HJ", "tfr_total": 150},
    {"code": "MCF040020", "label": "Amygdalectomie (adulte/enfant)", "specialite": "ORL", "type_hosp": "HJ", "tfr_total": 250},
    # --- Neurochirurgie ---
    {"code": "MEB000380", "label": "Canal Lombaire Étroit - Laminectomie < 3 étages", "specialite": "Neurochirurgie", "type_hosp": "HC", "tfr_total": 1200},
    {"code": "MEB000390", "label": "Canal Lombaire Étroit - Laminectomie > 3 étages", "specialite": "Neurochirurgie", "type_hosp": "HC", "tfr_total": 1200},
    {"code": "MEB000340", "label": "Laminoplastie", "specialite": "Neurochirurgie", "type_hosp": "HC", "tfr_total": 2000},
    # --- Ophtalmologie ---
    {"code": "MCC070050", "label": "Extraction intracapsulaire sans implantation", "specialite": "Ophtalmologie", "type_hosp": "HJ", "tfr_total": 550},
    {"code": "MCC070060", "label": "Extraction intracapsulaire + implant CA", "specialite": "Ophtalmologie", "type_hosp": "HJ", "tfr_total": 550},
    {"code": "MCC070080", "label": "Extraction extracapsulaire + implant CP", "specialite": "Ophtalmologie", "type_hosp": "HJ", "tfr_total": 550},
    {"code": "MCC070110", "label": "Phacoemulsification + implant", "specialite": "Ophtalmologie", "type_hosp": "HJ", "tfr_total": 650},
    {"code": "MCC100010", "label": "Chirurgie du strabisme", "specialite": "Ophtalmologie", "type_hosp": "HJ", "tfr_total": 500},
    {"code": "MCC090030", "label": "Intervention fistulisante glaucome", "specialite": "Ophtalmologie", "type_hosp": "HJ", "tfr_total": 550},
]


def get_all_nomenclature():
    """Retourne la nomenclature complète groupée par catégorie."""
    return {
        "consultations": CONSULTATIONS,
        "lettres_cles": [
            {
                "code": lc["code"],
                "label": lc["label"],
                "tarif_unitaire": lc.get("tarif_unitaire"),
                "bareme": lc.get("bareme"),
            }
            for lc in LETTRES_CLES
        ],
        "actes_hospitalisation": ACTES_HOSPITALISATION,
    }


def _strip_accents(text: str) -> str:
    """Remove diacritics for accent-insensitive matching (P3 fix)."""
    nfkd = unicodedata.normalize('NFD', text)
    return ''.join(c for c in nfkd if unicodedata.category(c) != 'Mn')


def suggest_from_soap(soap_note: dict) -> list:
    """
    Déduit les codes CNAM à partir d'une note SOAP.
    Logique heuristique avec normalisation des accents (P3).
    """
    suggestions = []
    assessment = (soap_note.get('assessment', '') or '').lower()
    plan = (soap_note.get('plan', '') or '').lower()
    combined = _strip_accents(f"{assessment} {plan}")

    # Mots-clés chirurgicaux → orienter vers actes hospitalisation
    # P3: strip accents on keywords too for consistent matching
    surgical_keywords = {
        _strip_accents(k): v for k, v in {
            "césarienne": "MJC030040",
            "accouchement": "MJC030010",
            "hernie": "MGC000020",
            "cholécystectomie": "MGE000070",
            "hémorroïde": "MGG000310",
            "fissure anale": "MGG000380",
            "prostate": "MHB000140",
            "cataracte": "MCC070110",
            "phaco": "MCC070110",
            "strabisme": "MCC100010",
            "glaucome": "MCC090030",
            "amygdale": "MCF040020",
            "fracture": "MAB030210",
            "laminectomie": "MEB000380",
        }.items()
    }

    matched = False
    for keyword, code in surgical_keywords.items():
        if keyword in combined:
            acte = next((a for a in ACTES_HOSPITALISATION if a["code"] == code), None)
            if acte:
                suggestions.append({
                    "code": acte["code"],
                    "label": acte["label"],
                    "tarif": acte["tfr_total"],
                    "categorie": "hospitalisation",
                    "justification": f"Détecté mot-clé « {keyword} » dans l'évaluation clinique."
                })
                matched = True

    # Mots-clés spécialiste (P3: accent-stripped)
    specialist_keywords = [_strip_accents(k) for k in ["spécialiste", "avis spécialisé", "référer", "expertise"]]
    if any(k in combined for k in specialist_keywords):
        suggestions.append({
            "code": "C_SPE",
            "label": "Consultation médecin spécialiste",
            "tarif": 45.0,
            "categorie": "consultation",
            "justification": "Avis spécialisé détecté dans le plan de traitement."
        })
        matched = True

    # Psychiatrie / neurologie
    psy_keywords = [_strip_accents(k) for k in ["psychiatr", "dépression", "anxiété", "neurolog", "épilepsie"]]
    if any(k in combined for k in psy_keywords):
        suggestions.append({
            "code": "C_PSY",
            "label": "Consultation psychiatre ou neurologue",
            "tarif": 50.0,
            "categorie": "consultation",
            "justification": "Pathologie neuropsychiatrique détectée."
        })
        matched = True

    # Dentaire
    dental_keywords = [_strip_accents(k) for k in ["dentaire", "carie", "extraction dentaire", "dent"]]
    if any(k in combined for k in dental_keywords):
        suggestions.append({
            "code": "C_DEN",
            "label": "Consultation médecin dentiste",
            "tarif": 30.0,
            "categorie": "consultation",
            "justification": "Acte dentaire détecté."
        })
        matched = True

    # Par défaut → consultation généraliste
    if not matched:
        suggestions.append({
            "code": "C_GEN",
            "label": "Consultation médecin généraliste",
            "tarif": 30.0,
            "categorie": "consultation",
            "justification": "Consultation standard — aucune spécialité détectée."
        })

    # P4 fix: deduplicate suggestions by code
    seen = set()
    unique = []
    for s in suggestions:
        if s['code'] not in seen:
            seen.add(s['code'])
            unique.append(s)
    return unique
