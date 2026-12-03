export const initialProducts = [
  { id: 'ST-1001', name: 'Studio Headphones', category: 'Electronics', price: 129, quantity: 24 },
  { id: 'ST-1002', name: 'Linen Notebook', category: 'Stationery', price: 18.5, quantity: 5 },
  { id: 'ST-1003', name: 'Stoneware Mug', category: 'Home goods', price: 26, quantity: 0 },
  { id: 'ST-1004', name: 'Mechanical Keyboard', category: 'Electronics', price: 89, quantity: 6 },
  { id: 'ST-1005', name: 'Canvas Backpack', category: 'Accessories', price: 64, quantity: 1 },
  { id: 'ST-1006', name: 'Task Desk Lamp', category: 'Home goods', price: 72, quantity: 12 },
]

export const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
export const quantityLimit = Number.MAX_SAFE_INTEGER.toLocaleString('en-US')

export function stockStatus(quantity) {
  if (quantity === 0) return 'Out of Stock'
  if (quantity <= 5) return 'Low Stock'
  return 'In Stock'
}

export function isValidPrice(price) {
  return Number.isFinite(price) && price > 0
}

function isValidQuantity(quantity) {
  return Number.isSafeInteger(quantity) && quantity >= 0
}

export function parseQuantity(input) {
  // Check the original text before Number can round it to an integer.
  if (!/^\d+$/.test(input)) return null
  const quantity = Number(input)
  return isValidQuantity(quantity) ? quantity : null
}

export function getInventoryTotals(products) {
  let quantity = 0
  let value = 0

  for (const product of products) {
    if (!isValidPrice(product.price) || !isValidQuantity(product.quantity)) {
      return { error: 'A product has an invalid price or quantity.' }
    }
    const productValue = product.price * product.quantity
    if (!Number.isFinite(productValue)) {
      return { error: 'This change makes a product’s inventory value too large. Lower its unit price or quantity.' }
    }
    quantity += product.quantity
    value += productValue
  }

  if (!Number.isSafeInteger(quantity)) {
    return { error: `This change puts the total quantity above ${quantityLimit}. Enter a lower quantity.` }
  }
  if (!Number.isFinite(value)) {
    return { error: 'This change makes the total inventory value too large. Lower the unit price or quantity.' }
  }
  return { quantity, value }
}

function isProductList(value) {
  if (!Array.isArray(value)) return false
  const ids = new Set()
  return value.every(product => {
    if (!product || typeof product !== 'object') return false
    const { id, name, category, price, quantity } = product
    if (!(typeof id === 'string' && id.trim()) && !Number.isSafeInteger(id)) return false
    if (ids.has(String(id))) return false
    ids.add(String(id))
    return typeof name === 'string' && name.trim().length > 0
      && typeof category === 'string' && category.trim().length > 0
      && isValidPrice(price) && isValidQuantity(quantity)
  })
}

export function readProductList(raw) {
  const products = JSON.parse(raw)
  if (!isProductList(products)) return null

  // Read numeric property tokens in valid JSON without matching inside quoted strings.
  // JSON.stringify writes safe integer quantities as digits, including in older saves.
  const numberFields = raw.matchAll(/("(?:[^"\\]|\\.)*")(?:\s*:\s*(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?))?/g)
  for (const [, key, number] of numberFields) {
    if (number !== undefined && JSON.parse(key) === 'quantity' && parseQuantity(number) === null) return null
  }
  return getInventoryTotals(products).error ? null : products
}
