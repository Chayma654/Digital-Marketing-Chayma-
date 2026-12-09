# TahlilTable · tes analyses, ton assiette

Chayma Ben Ahmed · DS2 Marketing Digital · ESSECT 2026 · tahliltable.vercel.app

| Étape | Essentiel |
|---|---|
| **1. Problème → idée** | On reçoit ses analyses sans les comprendre et des conseils alimentaires génériques, peu adaptés à la cuisine tunisienne et au budget. **Cible :** jeunes adultes et familles qui font un bilan sanguin. **Solution :** expliquer les résultats en mots simples (français / darija) et construire un plan alimentaire tunisien, à valider par un professionnel de santé. **Nom :** tahlil = analyse, table = repas. |
| **2. Fonctionnalités** | ① **Expliquer** glycémie, cholestérol, fer/ferritine, vitamine D, hémoglobine par rapport aux références, sans diagnostic. ② **Planifier** un menu tunisien de la semaine et calculer les apports. ③ **Organiser** la liste de courses avec budget en DT et un rappel de contrôle. **Originalité :** relier analyses, cuisine tunisienne et budget local, et passer à l'action. |
| **3. Approche IA** | **RAG + un seul agent.** RAG : valeurs de référence, recommandations nutritionnelles, aliments tunisiens. Agent : choisit les outils selon le cas (calculateur d'apports, menu, courses, rappel). Un seul agent suffit : plusieurs n'apporteraient pas de gain suffisant. |
| **4. Données & outils** | Résultats, âge, sexe (saisie utilisateur) ; références et recommandations (documents médicaux, RAG) ; plats tunisiens et prix (base locale, RAG). LLM (GPT ou Gemini). Outils : apports, menu, courses, rappel, recherche documentaire. |
| **5. Schéma** | Profil → saisie des valeurs → **confirmation** → agent → RAG → explication FR / darija (alerte si valeur très éloignée) → outils menu, apports, courses, rappel → « Parle de ces résultats à ton médecin ». |
| **6. Scénario** | Étudiante (données fictives), ferritine 9 ng/mL, budget 60 DT/semaine, pas de foie, thé après le repas. RAG : sous la référence. Menu riche en fer (lentilles, épinards, persil, citron), apports calculés, courses ≈ 33,50 DT, thé 1 h après le repas, rappel dans 3 mois, « Parle de ces résultats à ton médecin ». |
| **7. Contraintes & éthique** | **Coût et erreurs de lecture :** mémoire des cas fréquents, calculs par outils, confirmation des valeurs. **Santé et données sensibles :** aucun diagnostic, validation par un professionnel, consentement explicite, conservation minimale. |

### Marketing digital

- **Canaux :** Instagram et TikTok (recettes riches en fer, « je lis mon bilan avec toi »), groupes Facebook, SEO (*ferritine basse que manger*), partenariats laboratoires et nutritionnistes.
- **Tunnel :** découverte → intérêt → essai gratuit → premier menu → rappel à 3 mois → partage en famille.
- **KPI :** bilans analysés, menus générés, listes utilisées, rappels confirmés, rétention à 3 mois.
- **Modèle :** gratuit, premium familial, offre B2B ; jamais de vente de données de santé.

### Checklist

- [x] Problème, cible, solution, nom
- [x] 3 fonctionnalités + originalité
- [x] RAG + agent justifiés
- [x] Données et outils
- [x] Schéma et scénario
- [x] Contrainte et éthique
- [x] Démo en ligne
