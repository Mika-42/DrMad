// Jeu de démonstration local. Le catalogue, les promotions et les numéros affichés
// reprennent la vidéo du TP5. Les identifiants internes, stocks et données non
// accessibles dans l'archive sont des valeurs de démonstration.
export const items = [
  { _id: 'variole', name: 'variole', price: 75000, stock: 0, promotion: [] },
  { _id: 'ebola', name: 'ebola', price: 65000, stock: 4, promotion: [] },
  { _id: 'adeno', name: 'adeno', price: 5000, stock: 20, promotion: [
    { discount: 5, amount: 2 }, { discount: 10, amount: 5 },
  ] },
  { _id: 'covid', name: 'covid', price: 1000, stock: 60, promotion: [
    { discount: 10, amount: 10 }, { discount: 20, amount: 50 },
  ] },
  { _id: 'staphy', name: 'staphy', price: 500, stock: 80, promotion: [
    { discount: 5, amount: 5 }, { discount: 10, amount: 10 }, { discount: 20, amount: 50 },
  ] },
  { _id: 'prion', name: 'prion', price: 10000, stock: 8, promotion: [
    { discount: 10, amount: 2 },
  ] },
].map(item => ({ description: '', object: item._id, ...item }))

export const shopuser = [
  {
    _id: 'drmad',
    login: 'drmad',
    name: 'Dr Mad',
    password: '$2b$10$0nzjYIRzTd6pa73Doy3bXug1h1SVBZR/4jFGR8SnVvg08zHPmBqe2',
    orders: [{
      items: [
        { item: structuredClone(items.find(item => item._id === 'prion')), amount: 1 },
        { item: structuredClone(items.find(item => item._id === 'staphy')), amount: 1 },
      ],
      date: { $date: '2024-09-02T09:10:58.884Z' },
      total: 10500,
      status: 'finalized',
      uuid: 'ae7bc940-b2ff-48a5-9b9e-bdbd28bfac01',
    }],
  },
  {
    _id: 'client',
    login: 'client',
    name: 'Client de démonstration',
    password: '$2b$10$7UavFGxrY6m6phfTj.8p5eIdyAOJ2i3vumB.CV6Rm3ffdQnF4TV3K',
  },
]

export const shopAccountId = '65d721c44399ae9c8321832c'
export const bankaccounts = [
  { _id: 'compte-demo', number: '8901234567890-0000666', amount: 200000 },
  { _id: shopAccountId, number: 'FRSHOP4576901234567', amount: 0 },
]

export const transactions = [
  {
    uuid: '68a432dd-8dbc-4bf3-ab8f-44b3133f1b02',
    account: 'compte-demo',
    amount: -75000,
    date: { $date: '2023-05-30T09:05:00.000Z' },
  },
  {
    uuid: 'a7fffc40-82c4-42c1-9ae8-ed298b6c738d',
    account: 'compte-demo',
    amount: -10500,
    date: { $date: '2023-05-30T09:00:00.000Z' },
  },
]
