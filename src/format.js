const money = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })
const dateTime = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeStyle: 'medium' })

export const formatMoney = amount => money.format(amount)
export const formatDate = date => dateTime.format(new Date(date?.$date ?? date))

const transactionDay = new Intl.DateTimeFormat('en-US', {
  month: '2-digit', day: '2-digit', year: 'numeric',
})
const transactionTime = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
})

export function formatTransactionDate(date) {
  const instant = new Date(date.$date)
  return `${transactionDay.format(instant)} at ${transactionTime.format(instant)}`
}
