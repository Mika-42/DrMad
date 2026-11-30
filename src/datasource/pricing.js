// Les calculs passent par les centimes pour partager le même total
// entre l'aperçu du panier, la commande et la vérification bancaire.
export const cents = amount => Math.round(amount * 100)
export const roundMoney = amount => cents(amount) / 100

export function lineTotal(item, amount) {
  // Un seul palier s'applique : la meilleure remise atteinte sur cette ligne.
  const discount = Math.max(0, ...(item.promotion ?? [])
    .filter(promotion => amount >= promotion.amount)
    .map(promotion => promotion.discount))
  return roundMoney(item.price * amount * (1 - discount / 100))
}

export function basketTotal(lines) {
  return lines.reduce((total, { item, amount }) => total + cents(lineTotal(item, amount)), 0) / 100
}
