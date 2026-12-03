import { useEffect, useState } from 'react'
import { isValidPrice, parseQuantity, quantityLimit } from '../data/initialProducts.js'
import { Icon } from './Header.jsx'

function validate(values, price, quantity) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Enter a product name.'
  if (!values.category.trim()) errors.category = 'Enter a category.'
  if (!values.price.trim() || !isValidPrice(price)) {
    errors.price = 'Enter a finite price greater than zero.'
  }
  if (quantity === null) {
    errors.quantity = `Enter a whole number from 0 to ${quantityLimit}, using digits only.`
  }
  return errors
}

export default function ProductForm({ product, categories, onSave, onClose, onDelete }) {
  const [values, setValues] = useState(() => ({
    name: product?.name ?? '',
    category: product?.category ?? '',
    price: String(product?.price ?? ''),
    quantity: String(product?.quantity ?? ''),
  }))
  const [errors, setErrors] = useState({})
  const [saveError, setSaveError] = useState('')

  useEffect(() => {
    const dialog = document.getElementById('product-dialog')
    const opener = document.activeElement
    dialog.showModal()
    dialog.querySelector('[name="name"]').focus()
    return () => {
      dialog.close()
      if (opener instanceof HTMLButtonElement && opener.isConnected) {
        opener.focus({ preventScroll: true })
      } else {
        document.getElementById('product-search')?.focus()
      }
    }
  }, [])

  function handleSubmit(event) {
    event.preventDefault()
    const price = Number(values.price)
    const quantity = parseQuantity(values.quantity.trim())
    const nextErrors = validate(values, price, quantity)
    setErrors(nextErrors)
    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      event.currentTarget.elements.namedItem(firstError).focus()
      return
    }
    const error = onSave({
      name: values.name.trim(),
      category: values.category.trim(),
      price,
      quantity,
    })
    if (error) setSaveError(error)
  }

  function field(name, label, attributes) {
    return (
      <div className="field">
        <label htmlFor={`field-${name}`}>{label}</label>
        <input {...attributes} name={name} id={`field-${name}`} value={values[name]} required
          aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `error-${name}` : undefined}
          onChange={event => {
            const value = event.target.value
            setValues(previous => ({ ...previous, [name]: value }))
            if (errors[name]) setErrors(previous => ({ ...previous, [name]: undefined }))
            if (saveError) setSaveError('')
          }} />
        {errors[name] && <span className="field-error" id={`error-${name}`}>{errors[name]}</span>}
      </div>
    )
  }

  return (
    <dialog id="product-dialog" aria-labelledby="form-title" onCancel={onClose}>
      <form noValidate onSubmit={handleSubmit}>
        <div className="dialog-heading">
          <h2 id="form-title">{product ? 'Edit product' : 'Add product'}</h2>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close form"><Icon name="close" /></button>
        </div>
        {field('name', 'Product name', { type: 'text', placeholder: 'e.g. Studio Headphones' })}
        {field('category', 'Category', { type: 'text', list: 'category-options', placeholder: 'Choose or enter a category' })}
        <datalist id="category-options">{categories.map(category => <option key={category} value={category} />)}</datalist>
        <div className="field-pair">
          {field('price', 'Unit price (USD)', { type: 'number', inputMode: 'decimal', step: 'any', min: 0, placeholder: '0.00' })}
          {field('quantity', 'Quantity', { type: 'text', inputMode: 'numeric', placeholder: '0' })}
        </div>
        <p className="form-error field-error" role="alert">{saveError}</p>
        <div className="dialog-actions">
          {product && <button type="button" className="form-delete" onClick={() => onDelete(product)}><Icon name="trash" size={16} />Delete</button>}
          <button type="button" className="secondary-button" onClick={onClose}>Cancel</button>
          <button type="submit" className="primary-button">{product ? 'Update product' : 'Add product'}</button>
        </div>
      </form>
    </dialog>
  )
}
