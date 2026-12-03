import { useEffect, useState } from 'react'
import Header, { Icon } from './components/Header.jsx'
import StatsCards from './components/StatsCards.jsx'
import Filters from './components/Filters.jsx'
import ProductForm from './components/ProductForm.jsx'
import ProductList from './components/ProductList.jsx'
import { getInventoryTotals, initialProducts, readProductList, stockStatus } from './data/initialProducts.js'
import './App.css'

const PRODUCT_KEY = 'stockroom.products'
const THEME_KEY = 'stockroom.theme'
const emptyFilters = { search: '', category: '', stock: '', sort: '' }

function loadProducts() {
  let raw = null
  try {
    raw = localStorage.getItem(PRODUCT_KEY)
    const saved = raw === null ? null : readProductList(raw)
    if (saved) return { products: saved, recovered: false }
  } catch {
    // A malformed catalog is handled the same way as an invalid record.
  }
  return { products: initialProducts, recovered: raw !== null }
}

function loadDarkMode() {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark'
  } catch {
    return false
  }
}

function newProductId(products) {
  let id
  do {
    const random = crypto.getRandomValues(new Uint32Array(1))[0]
    id = 'ST-' + random.toString(16).padStart(8, '0').toUpperCase()
  } while (products.some(product => product.id === id))
  return id
}

export default function App() {
  const [{ products, recovered }, setCatalog] = useState(loadProducts)
  const [dark, setDark] = useState(loadDarkMode)
  const [filters, setFilters] = useState(emptyFilters)
  const [editor, setEditor] = useState(null)
  const [storageError, setStorageError] = useState(false)
  const [themeError, setThemeError] = useState(false)
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCT_KEY, JSON.stringify(products))
      setStorageError(false)
    } catch {
      setStorageError(true)
    }
  }, [products])

  useEffect(() => {
    const theme = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(THEME_KEY, theme)
      setThemeError(false)
    } catch {
      setThemeError(true)
    }
  }, [dark])

  const categories = [...new Set(products.map(product => product.category))].sort((a, b) => a.localeCompare(b))
  const search = filters.search.trim().toLowerCase()
  const visible = products.filter(product =>
    product.name.toLowerCase().includes(search)
    && (!filters.category || product.category === filters.category)
    && (!filters.stock || stockStatus(product.quantity) === filters.stock))
  // filter() created a new array, so sorting it preserves the catalog's original order.
  if (filters.sort === 'asc') visible.sort((a, b) => a.price - b.price)
  if (filters.sort === 'desc') visible.sort((a, b) => b.price - a.price)

  const editedProduct = editor && products.find(product => product.id === editor.id)
  const openAdd = () => setEditor({ id: null })

  function updateCatalog(nextProducts) {
    setCatalog({ products: nextProducts, recovered: false })
    if (filters.category && !nextProducts.some(product => product.category === filters.category)) {
      setFilters(previous => ({ ...previous, category: '' }))
    }
  }

  function saveProduct(values) {
    const nextProducts = editedProduct
      ? products.map(product => product.id === editedProduct.id ? { ...product, ...values } : product)
      : [...products, { ...values, id: newProductId(products) }]
    const { error } = getInventoryTotals(nextProducts)
    if (error) return error
    updateCatalog(nextProducts)
    setAnnouncement(`${values.name} ${editedProduct ? 'updated' : 'added'}.`)
    setEditor(null)
  }

  function deleteProduct(product) {
    if (!window.confirm(`Delete “${product.name}” from your inventory?`)) return
    updateCatalog(products.filter(item => item.id !== product.id))
    if (editor?.id === product.id) {
      setEditor(null)
    } else {
      requestAnimationFrame(() => document.getElementById('product-search')?.focus())
    }
    setAnnouncement(`${product.name} deleted.`)
  }

  return (
    <>
      <Header dark={dark} onToggleTheme={() => setDark(value => !value)} onAdd={openAdd} />
      <main className="container inventory">
        <StatsCards products={products} />
        <section className="catalog" aria-labelledby="catalog-heading">
          <div className="catalog-heading">
            <div className="catalog-title"><Icon name="catalog" size={22} /><h2 id="catalog-heading">Product catalog</h2></div>
            <span className="result-count" aria-live="polite">
              {visible.length === products.length ? products.length : `${visible.length} of ${products.length}`} {products.length === 1 ? 'product' : 'products'}
            </span>
          </div>
          <Filters filters={filters} categories={categories} onChange={(key, value) => setFilters(previous => ({ ...previous, [key]: value }))} />
          <ProductList products={visible} total={products.length} onEdit={id => setEditor({ id })} onDelete={deleteProduct}
            onAdd={openAdd} onReset={() => setFilters(emptyFilters)} />
        </section>
        <footer className={`save-status ${storageError || themeError || recovered ? 'save-error' : ''}`} role="status">
          <Icon name={storageError || themeError || recovered ? 'alert' : 'database'} size={15} />
          <span>
            {recovered && 'Saved inventory contained invalid data. The sample catalog was restored. '}
            {storageError ? 'Browser storage is unavailable. Product changes are saved only for this session.'
              : themeError ? 'Your browser could not save your theme preference.' : !recovered && 'Inventory saved on this device'}
          </span>
        </footer>
        <div className="sr-only" role="status">{announcement}</div>
      </main>
      {editor && <ProductForm product={editedProduct} categories={categories} onSave={saveProduct}
        onClose={() => setEditor(null)} onDelete={deleteProduct} />}
    </>
  )
}
