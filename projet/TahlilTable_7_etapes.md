# TahlilTable : tes analyses, ton assiette

ESSECT · 2e année Informatique de Gestion, spécialité E-Business · DS2 Marketing Digital · 2026 · Chayma Ben Ahmed · Démo : tahliltable.vercel.app

> **TahlilTable = tahlil (تحليل, analyse) + table (repas).** L'application explique un bilan sanguin en mots simples, en français ou en darija, puis **passe à l'action** : menu tunisien de la semaine, liste de courses en dinars et rappel de contrôle. Principe directeur : **aucun diagnostic, toujours un professionnel de santé dans la boucle.**

## Étape 1 : du problème à l'idée

| Élément | Réponse |
|---|---|
| Problème | Beaucoup de personnes reçoivent leurs analyses **sans les comprendre** (« ferritine 9 ng/mL : c'est grave ? ») et repartent avec des **conseils alimentaires génériques** (« mangez plus de fer »), peu adaptés à la cuisine tunisienne et à leur budget. Le contrôle suivant est souvent oublié. |
| Cible | Jeunes adultes et familles qui font un bilan sanguin. |
| Solution | Une application qui **explique** les résultats en mots simples (français / darija) et construit un **plan alimentaire concret** avec des plats tunisiens, à valider par un professionnel de santé. |
| Nom | **TahlilTable** : *tahlil* = analyse, *table* = repas. |
| Format | Application web mobile (prototype en ligne). |

## Étape 2 : fonctionnalités et originalité

### Trois fonctionnalités clés

1. **Expliquer** les résultats (glycémie, cholestérol, fer/ferritine, vitamine D, hémoglobine) par rapport aux valeurs de référence, **sans diagnostic** : jauge visuelle, phrase simple, source citée.
2. **Planifier** un menu de la semaine avec des **plats tunisiens adaptés** (lablabi, salade de lentilles, marqa sabanekh, loubia, chorba frik…) en respectant les préférences (pas de foie, végétarien, pas de poisson) et **calculer les apports**.
3. **Organiser** une **liste de courses avec budget en DT** (quantités, prix estimatifs, version économique) et **programmer un rappel de contrôle** (fichier agenda).

### Originalité (valeur ajoutée)

- Un chatbot généraliste explique ; TahlilTable **relie les analyses médicales à la cuisine tunisienne et au budget local**.
- Il **passe à l'action** (menu, courses, rappel) au lieu de se limiter à une explication.
- Il parle **darija** : l'information de santé devient accessible à toute la famille.
- Il connaît les **habitudes locales** : par exemple le thé juste après le repas, qui gêne l'absorption du fer, d'où le conseil d'attendre une heure.

## Étape 3 : choisir et justifier l'approche IA

**Choix : RAG + un seul agent avec des outils** (la « combinaison » du cours).

| Composant | Rôle | Pourquoi |
|---|---|---|
| RAG | Fournit les connaissances spécifiques : valeurs de référence, recommandations nutritionnelles, composition des aliments et plats tunisiens, prix | Ces informations doivent venir de **documents vérifiés**, pas de la mémoire du modèle |
| Agent | Choisit les actions et les outils selon le cas (fer bas → menu riche en fer ; cholestérol haut → moins de friture) | Le besoin ne s'arrête pas à une réponse : il faut **agir** |
| Outils | Calculateur d'apports, générateur de menu, liste de courses + budget, rappel de contrôle, recherche documentaire | Les **calculs sont faits par du code**, pas « devinés » par le modèle |

**Pourquoi un seul agent ?** Le périmètre est clair et les étapes s'enchaînent (expliquer → planifier → organiser). Plusieurs agents ajouteraient du coût et de la complexité **sans gain suffisant**.

**Pourquoi pas de fine-tuning ?** Les connaissances médicales et les prix évoluent : il vaut mieux mettre à jour la base RAG que réentraîner un modèle.

## Étape 4 : données, connaissances et outils

| Donnée | Source | Utilité |
|---|---|---|
| Résultats d'analyses, âge, sexe | Saisie par l'utilisateur (avec confirmation) | Personnaliser |
| Habitudes, préférences, budget, taille du foyer | Saisie par l'utilisateur | Adapter le menu et les quantités |
| Valeurs de référence, recommandations nutritionnelles | Documents médicaux (RAG) | Interpréter correctement |
| Aliments et plats tunisiens, apports, prix | Base nutritionnelle locale (RAG) | Adapter menus et budget |

**Modèle IA :** un modèle de langage (GPT ou Gemini) pour analyser et rédiger en français ou en darija.

**Outils :** calculateur d'apports, générateur de menu, liste de courses avec budget, rappel de suivi, recherche documentaire.

## Étape 5 : schéma de fonctionnement

```
Utilisateur ──► profil (âge, sexe, budget, habitudes)
     │
     ▼
Saisie des valeurs ──► ✓ confirmation par l'utilisateur
     │
     ▼
┌───────────────── AGENT TahlilTable (LLM) ─────────────────┐
│ 1. Recherche RAG : références, nutrition, plats tunisiens │
│ 2. Explication simple (FR / darija), sans diagnostic      │
│    └ valeur très éloignée → alerte « consulte un médecin »│
│ 3. Outil menu      → 7 jours, 2 repas, préférences        │
│ 4. Outil apports   → fer, fibres, énergie                 │
│ 5. Outil courses   → quantités + total en DT vs budget    │
│ 6. Outil rappel    → contrôle dans 3 mois (.ics)          │
└───────────────────────────────────────────────────────────┘
     │                          ▲
     ▼                          │ mémoire des cas fréquents
Plan : explication + menu + courses + rappel
     │
     ▼
« Parle de ces résultats à ton médecin » → validation par un professionnel
```

## Étape 6 : scénario concret d'utilisation

1. Une étudiante (données fictives : 21 ans, budget 60 DT par semaine, pas de foie, thé après le repas) veut comprendre son bilan.
2. Elle saisit une **ferritine à 9 ng/mL**, ses autres valeurs, son budget et ses habitudes, puis **confirme** sa saisie.
3. L'agent consulte le RAG : la valeur est **sous la référence indicative** (15 à 150 ng/mL pour une femme ; la référence de son laboratoire reste prioritaire). Les autres valeurs sont dans la référence.
4. Il génère un **menu tunisien riche en fer** (lentilles, épinards, persil, citron pour la vitamine C), sans foie, calcule les apports et établit la **liste de courses en DT** (dans la démo : environ 33,50 DT, sous le budget).
5. Il conseille d'**attendre une heure avant le thé**, programme un **rappel de contrôle dans 3 mois** et ajoute : **« Parle de ces résultats à ton médecin. »**

C'est exactement le scénario du bouton **▶** de la démo en ligne, avec le journal de l'agent visible (RAG, outils, décisions).

## Étape 7 : contraintes et responsabilité

### Contrainte technique ou économique

| Contrainte | Mesure |
|---|---|
| Les appels répétés aux modèles coûtent cher | Réponses **mises en mémoire** pour les cas fréquents |
| La lecture des valeurs peut contenir des erreurs | **Confirmation des valeurs** par l'utilisateur avant l'analyse |
| Un modèle de langage calcule mal | **Calculs faits par des outils** (apports, quantités, budget) |
| Les prix changent | Prix affichés comme **estimatifs**, base mise à jour |

### Enjeu éthique

| Risque | Mesure |
|---|---|
| Une erreur de santé peut nuire | **Aucun diagnostic**, aucune maladie nommée, aucun médicament proposé |
| Valeur très anormale | **Alerte** et orientation vers un médecin, pas un simple menu |
| Données médicales très sensibles | **Consentement explicite**, **conservation minimale**, suppression possible |
| Confiance aveugle dans l'IA | **Validation par un professionnel de santé**, sources citées |
| Exploitation commerciale | **Aucune vente de données**, aucune publicité ciblée sur la santé |

## Stratégie marketing digital

- **Positionnement :** « Comprendre ses analyses et passer à table », le compagnon santé-cuisine pensé pour la Tunisie.
- **Canaux :** Instagram et TikTok (recettes riches en fer en 30 secondes, « je lis mon bilan avec toi »), groupes Facebook familles et étudiants, SEO (*ferritine basse que manger*, *bilan sanguin explication*, *recette lentilles tunisienne*), partenariats avec laboratoires et nutritionnistes (QR code sur le compte rendu).
- **Tunnel :** découverte (vidéos recettes) → intérêt (article « lire son bilan ») → essai (première explication gratuite) → activation (premier menu + courses) → fidélisation (rappel à 3 mois) → recommandation (partage en famille).
- **KPI :** bilans analysés par semaine, taux de menus générés après explication, listes de courses utilisées, rappels confirmés, rétention à 3 mois.
- **Modèle économique :** gratuit (explication), premium (menus familiaux, suivi multi-bilans), offre B2B (laboratoires, nutritionnistes). Jamais de vente de données de santé.

## Checklist finale

- [x] Problème, cible, solution et nom
- [x] 3 fonctionnalités + originalité
- [x] Approche IA justifiée : RAG + un seul agent
- [x] Données, connaissances et outils
- [x] Schéma de fonctionnement
- [x] Scénario concret
- [x] Contrainte technique/économique et enjeu éthique, avec mesures
- [x] Démo en ligne : tahliltable.vercel.app

## Préparation à l'oral : réponses courtes

**« Présente ton projet en une phrase. »** TahlilTable explique un bilan sanguin en mots simples et le transforme en menu tunisien, liste de courses en dinars et rappel de contrôle, sans jamais poser de diagnostic.

**« Pourquoi RAG ? »** Parce que les valeurs de référence et la composition des plats tunisiens sont des connaissances précises : elles doivent venir de documents vérifiés et cités, pas de la mémoire du modèle.

**« Pourquoi un agent ? »** Parce qu'il faut agir : choisir les outils selon le résultat (menu, calcul d'apports, courses, rappel), pas seulement répondre.

**« Pourquoi pas plusieurs agents ? »** Le périmètre est simple et séquentiel ; plusieurs agents coûteraient plus cher sans gain suffisant.

**« Et si l'utilisateur se trompe en recopiant ? »** Il confirme ses valeurs avant l'analyse ; une valeur très éloignée déclenche une alerte et une orientation vers un médecin.

**« Ton application remplace-t-elle le médecin ? »** Non. Elle explique et aide à s'organiser ; chaque résultat se termine par « Parle de ces résultats à ton médecin ».

**« Comment tu gères les données de santé ? »** Consentement explicite, conservation minimale, suppression possible, aucune revente ni publicité ciblée.

**« Qu'est-ce qui est original ? »** Le lien entre analyses médicales, cuisine tunisienne et budget local, en darija, avec des actions concrètes.
