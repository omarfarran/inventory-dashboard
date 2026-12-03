import ProductCard from './ProductCard.jsx'
import { Icon } from './Header.jsx'

export default function ProductList({ products, total, onEdit, onDelete, onAdd, onReset }) {
  if (products.length === 0) {
    return (
      <div className="empty">
        <span className="empty-icon"><Icon name={total ? 'search' : 'box'} size={27} /></span>
        <h3>{total ? 'No matching products' : 'Your catalog is empty'}</h3>
        <p>{total ? 'Try another name or clear your filters.' : 'Add your first product to start tracking inventory.'}</p>
        <button className="secondary-button" type="button" onClick={total ? onReset : onAdd}>
          {total ? 'Clear filters' : 'Add your first product'}
        </button>
      </div>
    )
  }
  return (
    <table className="product-table" aria-label="Product catalog">
      <thead><tr>
        {['Product', 'Category', 'Unit price', 'Quantity', 'Stock status', 'Actions'].map(label =>
          <th key={label} scope="col">{label}</th>)}
      </tr></thead>
      <tbody>
        {products.map(product => <ProductCard key={product.id} product={product} onEdit={onEdit} onDelete={onDelete} />)}
      </tbody>
    </table>
  )
}
