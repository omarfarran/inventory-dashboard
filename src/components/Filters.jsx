import { Icon } from './Header.jsx'

function SelectFilter({ label, icon, value, onChange, children }) {
  return (
    <div className="select-control">
      <Icon name={icon} size={16} />
      <select aria-label={label} value={value} onChange={event => onChange(event.target.value)}>{children}</select>
      <span className="select-arrow"><Icon name="chevron" size={14} /></span>
    </div>
  )
}

export default function Filters({ filters, categories, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Search, filter and sort products">
      <label className="search">
        <Icon name="search" />
        <span className="sr-only">Search products by name</span>
        <input id="product-search" type="search" placeholder="Search products..." value={filters.search}
          onChange={event => onChange('search', event.target.value)} />
      </label>
      <SelectFilter label="Category filter" icon="tag" value={filters.category} onChange={value => onChange('category', value)}>
        <option value="">All categories</option>
        {categories.map(category => <option key={category} value={category}>{category}</option>)}
      </SelectFilter>
      <SelectFilter label="Stock status filter" icon="sliders" value={filters.stock} onChange={value => onChange('stock', value)}>
        <option value="">All statuses</option>
        {['In Stock', 'Low Stock', 'Out of Stock'].map(status => <option key={status}>{status}</option>)}
      </SelectFilter>
      <SelectFilter label="Sort by price" icon="sort" value={filters.sort} onChange={value => onChange('sort', value)}>
        <option value="">Default order</option>
        <option value="asc">Price: low to high</option>
        <option value="desc">Price: high to low</option>
      </SelectFilter>
    </div>
  )
}
