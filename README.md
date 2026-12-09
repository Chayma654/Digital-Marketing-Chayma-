# TahlilTable · Chayma Ben Ahmed

Projet de **Marketing Digital et IA** · ESSECT · 2e année Informatique de Gestion, spécialité E-Business · DS2 · 2026

## Liens

| | Lien |
|---|---|
| Démo TahlilTable | https://tahliltable.vercel.app |
| Portfolio | https://chayma-ben-ahmed.vercel.app |
| CV (PDF) | [cv/CV_Chayma_Ben_Ahmed.pdf](cv/CV_Chayma_Ben_Ahmed.pdf) |
| Projet en 7 étapes (complet) | [projet/TahlilTable_7_etapes.pdf](projet/TahlilTable_7_etapes.pdf) |
| Projet en 7 étapes (2 pages) | [projet/TahlilTable_7_etapes_court.pdf](projet/TahlilTable_7_etapes_court.pdf) |

## L'idée

**TahlilTable** (*tahlil* = analyse, *table* = repas) explique un bilan sanguin en mots simples, en français ou en darija, puis passe à l'action : menu tunisien de la semaine, liste de courses en dinars et rappel de contrôle. Aucun diagnostic : chaque résultat se termine par « Parle de ces résultats à ton médecin ».

- **Approche IA :** RAG (valeurs de référence, nutrition, plats tunisiens) + un seul agent avec des outils (calculateur d'apports, menu, courses, rappel).
- **Démo :** tout se passe dans le navigateur, avec des données fictives ; le journal de l'agent montre les recherches RAG et les outils utilisés. Le bouton ▶ joue le scénario de l'étudiante à la ferritine basse.

## Contenu du dépôt

```
tahliltable/   site du projet + démo interactive (HTML, CSS, JavaScript)
portfolio/     portfolio personnel animé
cv/            CV (HTML + PDF)
projet/        document des 7 étapes (Markdown + PDF, version complète et courte)
```

## Lancer en local

Ouvrir `tahliltable/index.html` ou `portfolio/index.html` dans un navigateur, ou lancer un petit serveur :

```
cd tahliltable
python -m http.server 8000
```

Déploiement : Vercel (site statique, sans étape de build).

> Prototype pédagogique : les valeurs de référence, apports et prix affichés sont indicatifs et ne remplacent pas l'avis d'un professionnel de santé.
