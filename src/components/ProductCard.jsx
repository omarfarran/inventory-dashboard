import { initialProducts, money, stockStatus } from '../data/initialProducts.js'
import { Icon } from './Header.jsx'

export default function ProductCard({ product, onEdit, onDelete }) {
  const { id, name, category, price, quantity } = product
  const status = stockStatus(quantity)
  const photo = initialProducts.findIndex(item => item.id === id)
  return (
    <tr className="product-row">
      <th scope="row" className="product-cell">
        <div className="product-identity">
          <span className={`thumb photo-${photo}`} aria-hidden="true">
            {photo === -1 && <Icon name="box" size={23} />}
          </span>
          <span className="identity-text">
            <span className="product-name">{name}</span>
            <span className="sku" title={String(id)}>{String(id)}</span>
          </span>
        </div>
      </th>
      <td className="category-cell"><span className="category-tag">{category}</span></td>
      <td className="price-cell numeric"><span className="mobile-label">Price</span>{money.format(price)}</td>
      <td className="quantity-cell numeric"><span className="mobile-label">Quantity</span>{quantity.toLocaleString('en-US')}</td>
      <td className="status-cell"><span className={`stock-badge ${status.toLowerCase().replaceAll(' ', '-')}`}>{status}</span></td>
      <td className="actions-cell">
        <div className="row-actions">
          <button type="button" className="icon-button" aria-label={`Edit ${name}`} title={`Edit ${name}`} onClick={() => onEdit(id)}>
            <Icon name="edit" size={16} />
          </button>
          <button type="button" className="icon-button delete-icon" aria-label={`Delete ${name}`} title={`Delete ${name}`} onClick={() => onDelete(product)}>
            <Icon name="trash" size={16} />
          </button>
        </div>
      </td>
    </tr>
  )
}
