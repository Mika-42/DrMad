# Stores Pinia

`shop.js` gère l’utilisateur courant, son panier et ses commandes. Il restaure le panier depuis la source à la connexion. `bank.js` gère le compte courant et les transactions de son relevé. Le changement de compte efface les données bancaires précédentes. Chaque déconnexion conserve la session de l’autre module.
