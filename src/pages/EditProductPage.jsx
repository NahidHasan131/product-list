import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useGetProductByIdQuery, useUpdateProductMutation } from '../store/productsApi'

export default function EditProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: product, isLoading } = useGetProductByIdQuery(id)
  const [updateProduct, { isLoading: saving }] = useUpdateProductMutation()

  const [form, setForm] = useState(null)

  useEffect(() => {
    if (product) {
      setForm({
        title: product.title || '',
        price: product.price || '',
        description: product.description || '',
        category: product.category || '',
        brand: product.brand || '',
        weight: product.weight || '',
        reviews: product.reviews?.map((r) => ({
          reviewerName: r.reviewerName || '',
          reviewerEmail: r.reviewerEmail || '',
          comment: r.comment || '',
        })) || [],
      })
    }
  }, [product])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleReviewChange = (index, field, value) => {
    const updated = form.reviews.map((r, i) => (i === index ? { ...r, [field]: value } : r))
    setForm({ ...form, reviews: updated })
  }

  const addReview = () =>
    setForm({ ...form, reviews: [...form.reviews, { reviewerName: '', reviewerEmail: '', comment: '' }] })

  const removeReview = (index) =>
    setForm({ ...form, reviews: form.reviews.filter((_, i) => i !== index) })

  const handleSubmit = async (e) => {
    e.preventDefault()
    await updateProduct({ id: Number(id), ...form, price: parseFloat(form.price), weight: parseFloat(form.weight) })
    navigate('/')
  }

  const handleReset = () => {
    if (product) {
      setForm({
        title: product.title,
        price: product.price,
        description: product.description,
        category: product.category,
        brand: product.brand,
        weight: product.weight,
        reviews: product.reviews?.map((r) => ({
          reviewerName: r.reviewerName,
          reviewerEmail: r.reviewerEmail,
          comment: r.comment,
        })) || [],
      })
    }
  }

  if (isLoading || !form) {
    return (
      <div className="flex justify-center py-20">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    )
  }

  return (
    <div className="flex-1 mx-4 p-4">
      {/* Breadcrumb */}
      <div className="text-sm breadcrumbs mb-4">
        <ul>
          <li><Link to="/" className="text-primary">Product</Link></li>
          <li className="text-gray-500">{product.title}</li>
        </ul>
      </div>

      <h2 className="text-lg font-bold mb-6">Edit Product</h2>

      <form onSubmit={handleSubmit}>
        {/* Title + Price */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="form-control">
            <label className="label pb-1">
              <span className="label-text text-xs"><span className="text-error">*</span> Title</span>
            </label>
            <input name="title" value={form.title} onChange={handleChange} className="input input-bordered w-full" required/>
          </div>
          <div className="form-control">
            <label className="label pb-1">
              <span className="label-text text-xs"><span className="text-error">*</span> Price</span>
            </label>
            <input name="price" type="number" step="0.01" value={form.price} onChange={handleChange} className="input input-bordered w-full" required/>
          </div>
        </div>

        {/* Description */}
        <div className="form-control mb-4">
          <label className="label pb-1">
            <span className="label-text text-xs">Description</span>
          </label>
          <textarea name="description" value={form.description} onChange={handleChange} className="textarea textarea-bordered w-full h-24 resize-y" />
        </div>

        {/* Category + Brand + Weight */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="form-control">
            <label className="label pb-1">
              <span className="label-text text-xs">Category</span>
            </label>
            <input name="category" value={form.category} onChange={handleChange} className="input input-bordered w-full"/>
          </div>
          <div className="form-control">
            <label className="label pb-1">
              <span className="label-text text-xs"><span className="text-error">*</span> Brand</span>
            </label>
            <input name="brand" value={form.brand} onChange={handleChange} className="input input-bordered w-full"/>
          </div>
          <div className="form-control">
            <label className="label pb-1">
              <span className="label-text text-xs">Weight</span>
            </label>
            <input name="weight" type="number" step="0.1" value={form.weight} onChange={handleChange} className="input input-bordered w-full" />
          </div>
        </div>

        {/* Reviews */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Reviews</h3>
          <div className="flex flex-col gap-3">
            {form.reviews.map((review, index) => (
              <div key={index} className="grid grid-cols-[1fr_1fr_1fr_auto] gap-3 items-end border border-base-200 rounded-lg p-3">
                <div className="form-control">
                  <label className="label pb-1">
                    <span className="label-text text-xs"><span className="text-error">*</span> Reviewer Name</span>
                  </label>
                  <input value={review.reviewerName} onChange={(e) => handleReviewChange(index, 'reviewerName', e.target.value)} className="input input-bordered input-sm w-full" required/>
                </div>
                <div className="form-control">
                  <label className="label pb-1">
                    <span className="label-text text-xs"><span className="text-error">*</span> Reviewer Email</span>
                  </label>
                  <input type="email" value={review.reviewerEmail} onChange={(e) => handleReviewChange(index, 'reviewerEmail', e.target.value)} className="input input-bordered input-sm w-full" required/>
                </div>
                <div className="form-control">
                  <label className="label pb-1">
                    <span className="label-text text-xs">Comment</span>
                  </label>
                  <input value={review.comment} onChange={(e) => handleReviewChange(index, 'comment', e.target.value)} className="input input-bordered input-sm w-full" />
                </div>
                <button type="button" className="btn btn-sm btn-ghost text-error mb-0.5" onClick={() => removeReview(index)}>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* Add Item */}
          <button
            type="button"
            className="btn btn-sm btn-ghost border border-dashed border-base-300 w-full mt-3 text-gray-500" onClick={addReview}>
            + Add Item
          </button>
        </div>

        {/* Footer actions */}
        <div className="flex justify-end gap-3 border-t border-base-200 pt-4">
          <button type="button" className="btn btn-ghost" onClick={handleReset}>Reset</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? <span className="loading loading-spinner loading-xs" /> : 'Submit'}
          </button>
        </div>
      </form>
    </div>
  )
}
