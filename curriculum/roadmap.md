# Roadmap — préparation Front-End sur 30 jours

Rythme indicatif : 3 à 4 heures par jour, 6 jours par semaine. Ce programme est une base adaptable, pas une course à terminer coûte que coûte.

## Semaine 1 — JavaScript et logique
- J1 : fonctions, conditions, boucles ; exercice 001 Analyseur de statistiques.
- J2 : tableaux, objets, parcours et mutations.
- J3 : map, filter, reduce, find, some, every.
- J4 : portée, closures, références et décomposition de problèmes.
- J5 : DOM, événements et formulaires.
- J6 : Promises, async/await, Fetch et erreurs.
- J7 : repos ou révision légère.

## Semaine 2 — React
- J8 : JSX, composants, props.
- J9 : useState et événements.
- J10 : formulaires et remontée d'état.
- J11 : useEffect, useRef et effets.
- J12 : Context et custom hooks.
- J13 : composition, architecture et refactor guidé.
- J14 : repos ou révision légère.

## Semaine 3 — Next.js et TypeScript
- J15 : App Router, pages, layouts et routing.
- J16 : Server Components et Client Components.
- J17 : data fetching et stratégies de rendu.
- J18 : Route Handlers, formulaires et erreurs.
- J19 : TypeScript utile en Front-End.
- J20 : états loading/error, validation et intégration.
- J21 : repos ou révision légère.

## Semaine 4 — Qualité et préparation à l'emploi
- J22 : HTML sémantique, CSS responsive et accessibilité.
- J23 : Git, GitHub et workflow de branches.
- J24 : debugging et tests.
- J25 : performance et qualité de code.
- J26 : challenges JavaScript sans IA.
- J27 : challenge React sans IA.
- J28 : revue/refactor d'un projet Next.js.
- J29 : entretien technique, portfolio et CV.
- J30 : bilan, lacunes restantes et plan de candidatures.

## Exercice 001 — Analyseur de statistiques
Créer toi-même `exercises/week-01-javascript/exercise-001.js` et y écrire une fonction `analyzeScores(scores)`.

La fonction doit retourner un objet contenant :
- `count` : nombre de notes ;
- `sum` : somme des notes ;
- `average` : moyenne ;
- `min` : note minimale ;
- `max` : note maximale ;
- `passed` : nombre de notes supérieures ou égales à 10 ;
- `failed` : nombre de notes strictement inférieures à 10.

Exemples attendus :
- `[12, 15, 8, 10, 5]` : count 5, sum 50, average 10, min 5, max 15, passed 3, failed 2.
- `[14]` : count 1, sum 14, average 14, min 14, max 14, passed 1, failed 0.
- `[]` : count 0, average/min/max non définis, passed 0, failed 0.

Avant de coder, décide et documente le contrat des entrées invalides. Proposition simple : accepter uniquement un tableau de nombres finis compris entre 0 et 20 ; sinon, rejeter l'entrée avec une erreur. Tu peux proposer une autre règle, mais elle doit être cohérente et testée.

Contraintes : JavaScript natif, ne pas muter le tableau reçu, code lisible, fonctions nommées si tu décomposes le problème. Prévois des tests pour tableau vide, une seule note, notes identiques, décimales et entrées invalides. Temps indicatif : 60 à 90 minutes. Documentation autorisée ; pas de solution générée par l'IA.
