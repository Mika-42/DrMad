# Routes

La vue globale est dans `App`. Les routes enfants de la boutique et de la banque utilisent respectivement `shopmain` et `bankmain`.

| URL | Vue ou action | Accès |
| --- | --- | --- |
| `/` | HomeView | Public |
| `/shop`, `/shop/home` | ShopHome | Public |
| `/shop/login` | ShopLogin | Public |
| `/shop/buy` | ShopBuy | Client connecté |
| `/shop/pay/:orderId?` | ShopPay | Client connecté |
| `/shop/orders` | ShopOrders | Client connecté |
| `/shop/logout` | Ferme la session boutique puis redirige vers l’accueil | Public |
| `/bank`, `/bank/home` | BankHome | Public |
| `/bank/account` | BankAccount | Public |
| `/bank/amount` | BankAmount | Compte courant |
| `/bank/operation` | BankOperation | Compte courant |
| `/bank/history` | BankHistory | Compte courant |
| `/bank/logout` | BankLogout | Compte courant |

`orderId` contient l’UUID public transmis à la prop `orderUuid`. Le paramètre est facultatif pour ouvrir **Payer** depuis la navigation. La banque affiche son message de déconnexion une seconde avant de vider le compte courant et de revenir à son accueil.
