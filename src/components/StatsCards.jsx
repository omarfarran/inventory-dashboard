import { getInventoryTotals, money, stockStatus } from '../data/initialProducts.js'
import { Icon } from './Header.jsx'

export default function StatsCards({ products }) {
  const { quantity, value, error } = getInventoryTotals(products)
  const lowStock = products.filter(product => stockStatus(product.quantity) === 'Low Stock').length
  const cards = [
    { label: 'Total products', value: products.length, icon: 'box', color: 'violet' },
    { label: 'Total quantity', value: error ? 'Unavailable' : quantity.toLocaleString('en-US'), icon: 'layers', color: 'blue' },
    { label: 'Total inventory value', value: error ? 'Unavailable' : money.format(value), icon: 'wallet', color: 'mint' },
    { label: 'Low stock products', value: lowStock, icon: 'alert', color: 'amber' },
  ]
  return (
    <section aria-label="Inventory statistics">
      <dl className="stats">
        {cards.map(card => (
          <div className={`stat ${card.color}`} key={card.label}>
            <dt><span className="stat-icon"><Icon name={card.icon} size={19} /></span>{card.label}</dt>
            <dd>{card.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
