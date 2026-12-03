import assert from 'node:assert/strict'
import test from 'node:test'
import { getInventoryTotals, parseQuantity, readProductList } from '../src/data/initialProducts.js'

const product = (id, price, quantity) => ({ id, name: 'Test product', category: 'Testing', price, quantity })

test('quantity input accepts digits only and rejects values that Number would round', () => {
  for (const value of ['', '1.0000000000000001', '1e1', '-1', '9007199254740992', '9007199254740993']) {
    assert.equal(parseQuantity(value), null, value)
  }
  for (const quantity of [0, 1, 5, 6, Number.MAX_SAFE_INTEGER]) {
    assert.equal(parseQuantity(String(quantity)), quantity)
  }
})

test('totals reject line value overflow, total value overflow, and unsafe total quantity', () => {
  assert.match(getInventoryTotals([product('a', 1e308, 2)]).error, /a product’s inventory value/)
  assert.match(getInventoryTotals([product('a', 1e308, 1), product('b', 1e308, 1)]).error, /total inventory value/)
  assert.match(getInventoryTotals([product('a', 1, Number.MAX_SAFE_INTEGER), product('b', 1, 1)]).error, /total quantity/)
  assert.deepEqual(getInventoryTotals([product('a', 1, Number.MAX_SAFE_INTEGER)]), {
    quantity: Number.MAX_SAFE_INTEGER,
    value: Number.MAX_SAFE_INTEGER,
  })
})

test('restoration checks raw quantity tokens before accepting parsed records', () => {
  const raw = JSON.stringify([product('a', 2, 1)])
  for (const quantity of ['1.0000000000000001', '9007199254740992', '9007199254740993', '1e-999', '1.5']) {
    assert.equal(readProductList(raw.replace('"quantity":1', `"quantity":${quantity}`)), null, quantity)
  }
  assert.equal(readProductList(raw.replace('"quantity":1', '"quantit\\u0079":1.0000000000000001')), null)
  const catalog = [{ ...product('a', 1, 0), name: 'Text with "quantity":1.0000000000000001' }]
  assert.deepEqual(readProductList(JSON.stringify(catalog)), catalog)
  assert.deepEqual(readProductList('[]'), [])
})

test('restoration rejects invalid prices and catalog totals', () => {
  const invalidCatalogs = [
    [product('a', null, 1)],
    [product('a', 1e308, 2)],
    [product('a', 1e308, 1), product('b', 1e308, 1)],
    [product('a', 1, Number.MAX_SAFE_INTEGER), product('b', 1, 1)],
  ]
  for (const catalog of invalidCatalogs) {
    assert.equal(readProductList(JSON.stringify(catalog)), null)
  }
  assert.equal(readProductList(JSON.stringify([product('a', 1, 1)]).replace('"price":1', '"price":1e999')), null)
})
