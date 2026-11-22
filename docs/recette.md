# Recette DrMad

Lancer `npm ci` puis `npm run dev`. Utiliser les accès de démonstration du [README](../README.md). Recharger la page entre deux essais qui doivent partir des mêmes soldes ou commandes.

## Vérifications effectuées

| Contrôle | Résultat |
| --- | --- |
| `npm run build` | Build Vite réussi |
| `node --test tests/*.test.js` | Tests Node réussis, dont isolation des paniers, remise, virements, annulation et paiement |
| Pages `/tests/components.html`, `/tests/checked-list-identity.html` et `/tests/routes.html` | Contrôles Chromium réussis |
| Parcours navigateur boutique → banque → boutique | Connexion erronée puis correcte, regroupement des articles, commande et UUID, virement, rejet d’un UUID et d’un compte destinataire invalides, puis finalisation avec le bon UUID |
| Relevé et déconnexion | Filtrage par période, borne inversée vidée, sélection purgée, UUID visibles, message de virement effacé après cinq secondes et retour automatique à l’accueil bancaire |

## Cas à reproduire

- **Filtres du catalogue.** Activer les filtres de prix, de nom et de stock ensemble, puis décocher l’un d’eux. Vérifier que les filtres actifs s’appliquent conjointement et qu’un article masqué perd sa sélection.
- **Panier.** Ajouter un même article deux fois, puis essayer une quantité négative ou fractionnaire. Supprimer une ligne et vider le reste. Vérifier aussi qu’une déconnexion suivie d’une connexion au même client retrouve son panier, même après avoir utilisé un deuxième compte.
- **Commande.** Vérifier le total remisé avant de créer la commande. Après création, le panier est vide et le paiement affiche l’UUID. Annuler une seconde commande dans **Mes commandes** et vérifier qu’elle offre ensuite une ligne `cancelled`.
- **Banque.** Essayer un compte inconnu. Vérifier le solde et le relevé du compte client, effectuer un retrait, puis un virement vers la boutique. Vérifier les deux comptes et les UUID distincts du débit et du crédit. Un solde négatif s’affiche en rouge.
- **Dates et sélection.** Filtrer le relevé à partir d’un jour, jusqu’à un jour, puis sur un jour unique. Inverser les bornes dans les deux sens. **Détails** affiche l’UUID de la ligne, **Voir** affiche les UUID des lignes cochées visibles.
- **Paiement.** Essayer un UUID inconnu, un retrait, une écriture de crédit et un virement au mauvais montant. Une commande en attente ne change d’état qu’avec le débit exact vers le compte boutique.
- **Navigation et sessions.** Ouvrir directement une URL privée après rechargement. Vérifier la redirection vers la connexion adéquate. Déconnecter la banque et vérifier que la session boutique reste disponible.

Les résultats portent sur la source de démonstration. Voir [la provenance des données](fixtures.md).
