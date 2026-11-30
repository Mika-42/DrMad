# Modèle et invariants

| Objet | Structure |
| --- | --- |
| Utilisateur boutique | `_id`, `login`, hash bcrypt `password`, `basket` et `orders` |
| Produit | `_id`, `name`, `description`, `price`, `promotion`, `object` et `stock` |
| Panier | `{items: [{item: <_id produit>, amount: <quantité>} ]}`. Un ajout au même produit augmente la quantité existante. |
| Commande | Produits et quantités copiés au moment de l’achat, `date`, `total`, `status` et `uuid` |
| Compte | `_id`, numéro public `number` et solde `amount` |
| Transaction | `{uuid, account, amount, date: {$date: <ISO>}, destination?}`. `account` et `destination` référencent les identifiants internes des comptes. |

## Boutique

Les quantités sont des entiers strictement positifs. Le coût d’une ligne inclut la remise du meilleur palier atteint et s’arrondit au centime. Le total est la somme de ces lignes. Le stock sert au filtre du catalogue.

Une commande appartient au client qui l’a créée. Elle naît en `waiting_payment`, puis passe à `cancelled` ou `finalized`. Pour la finaliser, l’UUID doit identifier un débit égal à l’opposé du total, à destination du compte boutique `65d721c44399ae9c8321832c`. La vérification consulte le virement déjà enregistré.

## Banque

Un retrait crée un débit. Un virement crée un débit avec une destination et un crédit sur le compte destinataire. Les écritures ont des UUID distincts, la même date et des montants opposés. La réponse donne l’UUID du débit et le nouveau solde source. Toutes les validations précèdent la mutation des soldes et de l’historique.

Les montants saisis sont strictement positifs, à deux décimales au maximum. Un compte peut avoir un solde négatif. Le relevé s’appuie sur les écritures du compte, affiche `S` pour un débit et `D` pour un crédit, puis trie par instant décroissant. Les deux bornes de dates incluent toute la journée choisie dans le fuseau local du navigateur.
