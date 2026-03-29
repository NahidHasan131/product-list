import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGetProductsQuery } from '../store/productsApi'

const LIMIT = 10

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star}
          className={`w-4 h-4 ${star <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
          fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function Pagination({ page, total, limit, onPageChange }) {
  const totalPages = Math.ceil(total / limit)
  if (totalPages <= 1) return null

  const getPages = () => {
    const pages = []
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
      return pages
    }
    pages.push(1)
    if (page > 3) pages.push('...')
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) pages.push(i)
    if (page < totalPages - 2) pages.push('...')
    pages.push(totalPages)
    return pages
  }

  return (
    <div className="flex items-center justify-center gap-1 py-4">
      <button className="btn btn-sm btn-ghost" onClick={() => onPageChange(page - 1)} disabled={page === 1}>«</button>
      {getPages().map((p, i) =>
        p === '...' ? (
          <span key={`d${i}`} className="px-2 text-gray-400">···</span>
        ) : (
          <button key={p} className={`btn btn-sm ${p === page ? 'btn-primary' : 'btn-ghost'}`} onClick={() => onPageChange(p)}>{p}</button>
        )
      )}
      <button className="btn btn-sm btn-ghost" onClick={() => onPageChange(page + 1)} disabled={page === Math.ceil(total / limit)}>»</button>
      <span className="ml-2 text-sm text-gray-500">{limit} / page</span>
    </div>
  )
}

export default function ProductsPage() {
  const [page, setPage] = useState(1)
  const navigate = useNavigate()
  const { data, isLoading, isError } = useGetProductsQuery({ limit: LIMIT, skip: (page - 1) * LIMIT })

  return (
    <>
      {isLoading && (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      )}
      {isError && <p className="text-center text-error py-10">Failed to load products.</p>}

      {data && (
        <>
          <div className="overflow-x-auto rounded-lg border border-base-200 shadow-sm">
            <table className="table table-zebra text-sm min-w-350">
              <thead className="bg-base-200 text-base-content">
                <tr>
                  <th className="sticky left-0 bg-base-200 z-10 min-w-40 text-center">Title</th>
                  <th className="min-w-28 text-center">Category</th>
                  <th className="min-w-26 text-center">Price</th>
                  <th className="min-w-26 text-center">Discount</th>
                  <th className="min-w-35 text-center">Rating</th>
                  <th className="min-w-32 text-center">Stock</th>
                  <th className="min-w-37 text-center">Tags</th>
                  <th className="min-w-30 text-center">Brand</th>
                  <th className="min-w-33 text-center">SKU</th>
                  <th className="min-w-20 text-center">Weight</th>
                  <th className="min-w-42 text-center">Dimensions</th>
                  <th className="min-w-32.5 text-center">Warranty</th>
                  <th className="min-w-40 text-center">Shipping</th>
                  <th className="min-w-22.5 text-center">Min QTY</th>
                  <th className="sticky right-0 bg-base-200 z-10 min-w-25 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.products.map((p) => (
                  <tr key={p.id} className="hover">
                    <td className="sticky left-0 bg-base-100 z-10 font-medium text-center">{p.title}</td>
                    <td><span className="badge badge-ghost badge-sm capitalize text-center">{p.category}</span></td>
                    <td className="font-bold text-center">${p.price}</td>
                    <td>{p.discountPercentage?.toFixed(2)}%</td>
                    <td><StarRating rating={p.rating} /></td>
                    <td className='text-center'>
                      <span className={`badge badge-sm whitespace-nowrap ${p.stock > 10 ? 'badge-success' : 'badge-error'} text-white `}>
                        {p.stock <= 10 ? 'Low Stock' : 'In Stock'} ({p.stock})
                      </span>
                    </td>
                    <td>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {p.tags?.map((tag) => (
                          <span key={tag} className="badge badge-outline badge-xs uppercase font-semibold">{tag}</span>
                        ))}
                      </div>
                    </td>
                    <td className='text-center'>{p.brand}</td>
                    <td className="font-mono text-xs text-center">{p.sku}</td>
                    <td className='text-center'>{p.weight}</td>
                    <td className="text-xs text-gray-500 text-center">
                      {p.dimensions ? `${p.dimensions.width} x ${p.dimensions.height} x ${p.dimensions.depth}` : '—'}
                    </td>
                    <td className="text-xs text-center">{p.warrantyInformation}</td>
                    <td className="text-xs text-center">{p.shippingInformation}</td>
                    <td className='text-center'>{p.minimumOrderQuantity}</td>
                    <td className="sticky right-0 bg-base-100 z-10">
                      <div className="flex flex-col gap-1">
                        {/* View */}
                        <button className="btn btn-sm btn-primary px-3"
                          onClick={() => navigate(`/products/${p.id}`)}>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        {/* Edit */}
                        <button className="btn btn-sm btn-ghost border border-base-300 px-3"
                          onClick={() => navigate(`/products/${p.id}/edit`)}>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination page={page} total={data.total} limit={LIMIT} onPageChange={setPage} />
        </>
      )}
    </>
  )
}
