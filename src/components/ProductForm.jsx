import { useState, useEffect } from 'react'
import { useAddProductMutation, useUpdateProductMutation } from '../store/productsApi'

const emptyForm = { title: '', description: '', price: '', category: '', stock: '' }

export default function ProductForm({ editProduct, onClose }) {
  const [form, setForm] = useState(emptyForm)
  const [addProduct, { isLoading: adding }] = useAddProductMutation()
  const [updateProduct, { isLoading: updating }] = useUpdateProductMutation()

  useEffect(() => {
    if (editProduct) {
      setForm({
        title: editProduct.title,
        description: editProduct.description,
        price: editProduct.price,
        category: editProduct.category,
        stock: editProduct.stock,
      })
    } else {
      setForm(emptyForm)
    }
  }, [editProduct])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const payload = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock) }
    if (editProduct) {
      await updateProduct({ id: editProduct.id, ...payload })
    } else {
      await addProduct(payload)
    }
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-base-100 rounded-xl p-6 w-full max-w-md shadow-xl">
        <h2 className="text-lg font-bold mb-4">
          {editProduct ? 'Edit Product' : 'Add Product'}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {['title', 'description', 'price', 'category', 'stock'].map((field) => (
            <input
              key={field}
              name={field}
              value={form[field]}
              onChange={handleChange}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              className="input input-bordered w-full"
              required
            />
          ))}
          <div className="flex gap-2 justify-end mt-2">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={adding || updating}>
              {adding || updating ? 'Saving...' : editProduct ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
