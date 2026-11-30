# Architecture et contrats

```text
Vue → store Pinia (état partagé) → service public
Vue (opération sans état partagé) → service public
Service public → localsource.service.js → data.js
```

- `src/main.js` installe Pinia et Vue Router avant de monter Vue.
- `src/router/index.js` compose les vues. App garde l’emplacement global, ShopView utilise `shopmain` et BankView utilise `bankmain`.
- `src/views` porte les parcours. Les composants génériques de `src/components` manipulent leurs props, événements et slots.
- `src/stores/shop.js` gère la session client, le panier et la liste de ses commandes. `src/stores/bank.js` gère le compte courant et son relevé.
- Les façades de `src/services` appellent la source locale. La création et le paiement de commandes passent directement des vues à la façade. Les changements de panier ou de compte passent par les stores.
- `src/datasource/localsource.service.js` applique les règles de mutation de la source en mémoire. `pricing.js` partage le calcul des remises et l’arrondi entre le panier et les commandes.

## Réponses

Un succès renvoie `{error: 0, status: 200, data}`. Une erreur renvoie un code positif, un statut d’échec et un message dans `data`. Les services transmettent l’enveloppe complète. Les lectures et les mutations renvoient des copies indépendantes des objets stockés dans `data.js`.

Voir [le modèle](model.md) pour les états et les règles de paiement, et [l’audit](fixtures.md) pour la provenance des données.
