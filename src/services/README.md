# Façades de services

`shop.service.js` et `bankaccount.service.js` transmettent les appels à `datasource/localsource.service.js`. Le service bancaire expose les quatre fonctions principales avec leurs variantes privées `*FromLocalSource`, comme demandé dans le TP5. Les façades renvoient l’enveloppe `{error, status, data}` complète.
