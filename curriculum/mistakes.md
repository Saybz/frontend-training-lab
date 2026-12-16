# Journal des erreurs récurrentes

Note les erreurs qui reviennent, pas chaque petite faute de frappe.

| Date | Notion | Erreur observée | Cause probable | Stratégie pour l'éviter | Re-test |
|---|---|---|---|---|---|
| 2026-12-16 | Validation / cas limites | `null` / `undefined` traités comme tableau vide via `?.length` | Pas de garde `Array.isArray` avant la logique | Valider le type (tableau) avant tout traitement métier | Mini-exo validation (~18–19 déc.) |
| 2026-12-16 | Gestion d'erreurs | Retourner une string au lieu de `throw new Error` | Contrat d'erreur flou au départ | Décider throw vs return avant de coder ; rester cohérent | — |
| 2026-12-16 | Arrondi / cas vides | `Math.round` appliqué à `undefined` → `NaN` sur tableau vide | Pipeline d'arrondi trop large / trop tôt | N'arrondir que les valeurs numériques déjà définies | — |
