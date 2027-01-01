// Monthly and annual amounts in MAD before VAT. All seat counts include the owner.
export const plans = {
  Essentiel: { users:1, month:0, year:0 },
  Pro: { users:3, month:400, year:3600 },
  Business: { users:5, month:1200, year:10800 },
  Apex: { users:10, month:3000, year:24000 },
  'Apex Dédié': { users:null, month:null, year:null },
}
export const withVat = amount => Math.round(amount*1.2)
export const money = (n,lang) => n.toLocaleString(lang==='ar'?'en':lang).replaceAll('\u202f',' ')
