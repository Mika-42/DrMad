# DrMad

DrMad regroupe une boutique et une banque simulées dans le navigateur. Le projet utilise JavaScript, Vue 3, Pinia, Vue Router, Vite, bcryptjs et du CSS natif.

## Démarrer

Utiliser Node.js 20.19+ (branche 20) ou 22.12+.

```sh
npm ci
npm run dev
```

Ouvrir l’adresse affichée par Vite, généralement `http://127.0.0.1:5173`.

| Accès de démonstration | Valeur |
| --- | --- |
| Identifiant et mot de passe boutique | `drmad` / `drmad` |
| Second client pour vérifier l’isolation des paniers | `client` / `client` |
| Numéro du compte bancaire client | `8901234567890-0000666` |
| Numéro du compte bancaire boutique | `FRSHOP4576901234567` |

Les paniers, commandes, soldes et transactions sont conservés en mémoire pendant la navigation et les changements de session. Un rechargement restaure les valeurs initiales.

## Essayer un achat de bout en bout

1. Dans **Boutique → Login**, se connecter avec `drmad` / `drmad`.
2. Dans **Acheter**, ajouter trois prions. Le total est de 27 000 € après la remise de 10 %. Cliquer sur **Acheter** pour créer une commande et relever son UUID.
3. Dans **Banque → Mon compte**, saisir le numéro client. Dans **Débit / Virement**, saisir 27000, cocher **Destinataire** et renseigner le numéro de compte de la boutique.
4. Valider le virement et copier l’UUID du débit. Après cinq secondes, il reste accessible dans **Historique → Détails**.
5. Dans **Boutique → Mes commandes**, cliquer sur **Payer** pour la commande en attente. Coller l’UUID du virement et valider. La commande passe à `finalized`.

Le catalogue propose des filtres de prix, de nom et de stock. Le panier accepte les ajouts groupés, la suppression d'articles et la remise à zéro. Une commande en attente peut être annulée. Dans la banque, **Historique** permet de filtrer par période et d’afficher les UUID d’une ou plusieurs transactions.

## Données de cours

L’archive officielle liée depuis le TP2 répond HTTP 403 et les pièces jointes ne contiennent pas son `data.js`. La source de démonstration reprend le catalogue, les promotions et les numéros de compte lisibles dans la vidéo du TP5. Les autres valeurs et les hypothèses sont documentées dans [l’audit des données](docs/fixtures.md).

## Vérifier

```sh
node --test tests/*.test.js
npm run build
npm run preview
```

Le serveur de développement donne aussi accès à `/tests/components.html`, `/tests/checked-list-identity.html` et `/tests/routes.html`. Voir [les cas de recette](docs/recette.md) et [l’architecture](docs/architecture.md).
