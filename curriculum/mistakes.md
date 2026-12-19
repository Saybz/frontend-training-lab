# Journal des erreurs récurrentes

Note les erreurs qui reviennent, pas chaque petite faute de frappe.

| Date | Notion | Erreur observée | Cause probable | Stratégie pour l'éviter | Re-test |
|---|---|---|---|---|---|
| 2026-12-16 | Validation / cas limites | `null` / `undefined` traités comme tableau vide via `?.length` | Pas de garde `Array.isArray` avant la logique | Valider le type (tableau) avant tout traitement métier | Mini-exo validation |
| 2026-12-16 | Gestion d'erreurs | Retourner une string au lieu de `throw new Error` | Contrat d'erreur flou au départ | Décider throw vs return avant de coder ; rester cohérent | — |
| 2026-12-16 | Arrondi / cas vides | `Math.round` appliqué à `undefined` → `NaN` sur tableau vide | Pipeline d'arrondi trop large / trop tôt | N'arrondir que les valeurs numériques déjà définies | — |
| 2026-12-19 | Références / immutabilité | `[...products]` puis muter un objet → original modifié | Copie superficielle du tableau seulement | Copier l'objet ciblé (`{ ...p, … }`), pas seulement le tableau | Rétention 002 |
| 2026-12-19 | Opérateurs | `=` dans un `if` au lieu de comparer | Confusion assignation / comparaison | Toujours `===` ; jamais d'assignation dans une condition | — |
| 2026-12-19 | Validation | `if (!value)` refuse `0` (quantité valide) | Falsy trop large | Tester `== null` / `Number.isFinite` selon le contrat | — |
