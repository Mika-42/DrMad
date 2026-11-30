# Données officielles et données de démonstration

Le commit de départ `3e312b3` contient uniquement un README. Les six PDF et la vidéo ne livrent aucun fichier `data.js`. L’archive `src` liée depuis la page 2 de « TP n°2 — solution » répond HTTP 403 depuis l’environnement de travail.

<https://cours-info.iut-bm.univ-fcomte.fr/upload/supports/S3/Vuejs/TP/tp2/vuejs-tp2-solus.tgz>

## Provenance de la source locale

| Élément | Provenance |
| --- | --- |
| Catalogue, prix en euros et paliers de promotion | Affichés dans la vidéo du TP5, autour de 02:00–03:20 |
| Variole hors stock | Exemple du TP3. Quantités des autres produits choisies pour la démonstration |
| Compte client et solde initial de 200 000 €, numéro boutique | Affichés dans la vidéo, autour de 04:49–06:18 |
| Identifiant interne du compte boutique | Donné dans le préambule du TP5 |
| Utilisateur `drmad` | Identifiants publics donnés dans le TP4, hash bcrypt généré pour la démo |
| Deuxième utilisateur `client` | Donnée de démonstration pour vérifier l’isolation des paniers |
| Commande terminée à 10 500 € et deux débits initiaux | Montants et dates visibles dans la vidéo. Contenu de la commande, heures des débits et UUID de démonstration |
| Autres champs internes | Identifiants, descriptions et solde initial boutique choisis pour la démonstration |

Le panier filmé aboutit à 468 500 €, ce que donne la remise de 10 % sur les trois prions de cette commande. Pour les articles à plusieurs paliers, la source applique la meilleure remise atteinte à toute la quantité de la ligne. La vidéo ne tranche pas le cumul entre paliers.

Les parcours se testent avec cette source. L’alignement avec les exports, identifiants et enregistrements exacts de l’archive reste à vérifier lorsqu’elle sera accessible.
