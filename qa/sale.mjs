import assert from 'node:assert/strict'
import { saleSummary } from '../src/sale.js'

let variants=0
for (let quantity=2;quantity<=24;quantity++) {
  for (let first=1;first<quantity;first++) {
    for (const price of [100,101,500,9999]) {
      for (const withCredit of [true,false]) {
        for (const stage of ['receipt','return','credit','dashboard','settled']) {
          const s=saleSummary({quantity,first,price,stage,withCredit})
          assert.equal(s.outstanding[0]+s.outstanding[1],s.due)
          assert(s.outstanding.every(n=>n>=0))
          assert.equal(s.due+s.received+s.credit,s.billed)
          assert.equal(s.shipped-s.back+s.stock,24)
          variants++
        }
      }
    }
  }
}
console.log('Reconciled variants',variants)
