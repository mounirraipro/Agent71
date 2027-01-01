// All monetary calculations use centimes. The rate is illustrative for this scenario.
export const flow = ['quote','shared','ordered','firstDelivery','firstInvoice','secondDelivery','secondInvoice','receipt','return','credit','dashboard','settled']

export function saleSummary({ quantity, first, price, stage, withCredit }) {
  const reached = name => flow.indexOf(stage) >= flow.indexOf(name)
  const net = Number(price) * 100
  const gross = net + Math.round(net * .20)
  const second = quantity - first
  const shipped = reached('secondDelivery') ? quantity : reached('firstDelivery') ? first : 0
  const back = withCredit && reached('return') ? 1 : 0
  const credit = withCredit && reached('credit') ? gross : 0
  const invoices = [reached('firstInvoice') ? gross * first : 0, reached('secondInvoice') ? gross * second : 0]
  const billed = invoices[0] + invoices[1]
  const deposit = Math.min(300000, Math.floor(gross * first * 5/6))
  const received = stage==='settled' ? billed-credit : reached('receipt') ? deposit : 0
  return {
    shipped, back, credit, invoices, billed, deposit, received, net, gross,
    due:billed-credit-received, stock:24-shipped+back,
    outstanding:[Math.max(0,invoices[0]-received),invoices[1]-credit-Math.max(0,received-invoices[0])]
  }
}
