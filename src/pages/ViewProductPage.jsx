import { useState, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useGetProductByIdQuery } from '../store/productsApi'
import { PhotoProvider, PhotoView } from 'react-photo-view'
import 'react-photo-view/dist/react-photo-view.css'

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} className={`w-4 h-4 ${star <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function ToolBtn({ onClick, active, title, children }) {
  return (
    <button onClick={onClick} title={title} className={`p-2 rounded transition-colors ${active ? 'text-yellow-300' : 'text-white hover:text-yellow-300'}`}>
      {children}
    </button>
  )
}

export default function ViewProductPage() {
  const { id } = useParams()
  const { data: p, isLoading } = useGetProductByIdQuery(id)

  const flipXRef = useRef(1)
  const flipYRef = useRef(1)
  const [flipX, setFlipX] = useState(1)
  const [flipY, setFlipY] = useState(1)

  const toggleFlipX = () => { flipXRef.current *= -1; setFlipX(flipXRef.current) }
  const toggleFlipY = () => { flipYRef.current *= -1; setFlipY(flipYRef.current) }

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    )
  }

  if (!p) return <p className="text-center text-error py-10">Product not found.</p>

  return (
    <div className="flex-1 mx-4 p-4">
      <div className="text-sm breadcrumbs mb-2">
        <ul>
          <li><Link to="/" className="text-primary">Product</Link></li>
          <li className="text-gray-500">{p.title}</li>
        </ul>
      </div>

      <h2 className="text-2xl font-bold mb-4">Product Views</h2>

      <div className="bg-base-100 border border-base-300 rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-base pb-4 mb-4 border-b border-base-300">{p.title}</h3>

        {/* Images with react-photo-view */}
        {p.images?.length > 0 && (
          <PhotoProvider
            speed={() => 300}
            easing={() => 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'}
            toolbarRender={({ onScale, scale, onRotate, rotate }) => (
              <div className="flex items-center gap-1">
                {/* Flip X */}
                <ToolBtn onClick={toggleFlipX} active={flipX === -1} title="Flip Horizontal">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" />
                  </svg>
                </ToolBtn>
                {/* Flip Y */}
                <ToolBtn onClick={toggleFlipY} active={flipY === -1} title="Flip Vertical">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12M8 7l4-4M8 7l4 4M16 17H4m12 0l-4 4m4-4l-4-4" />
                  </svg>
                </ToolBtn>
                {/* Rotate CW */}
                <ToolBtn onClick={() => onRotate(rotate + 90)} title="Rotate Clockwise">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </ToolBtn>
                {/* Rotate CCW */}
                <ToolBtn onClick={() => onRotate(rotate - 90)} title="Rotate Anti-Clockwise">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 4v5h-.582M4.062 11A8.001 8.001 0 0119.418 9M19.418 9H15M4 20v-5h.581m0 0a8.003 8.003 0 0015.357-2M4.581 15H9" />
                  </svg>
                </ToolBtn>
                {/* Zoom In */}
                <ToolBtn onClick={() => onScale(scale + 0.5)} title="Zoom In">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </ToolBtn>
                {/* Zoom Out */}
                <ToolBtn onClick={() => onScale(scale - 0.5)} title="Zoom Out">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
                  </svg>
                </ToolBtn>
              </div>
            )}
          >
            <div className="flex gap-3 mb-6">
              {p.images.map((img, i) => (
                <PhotoView
                  key={i} src={img}
                  render={({ attrs }) => (
                    <img src={img} alt={p.title} {...attrs}
                      style={{
                        ...attrs.style,
                        transform: `${attrs.style?.transform ?? ''} scaleX(${flipXRef.current}) scaleY(${flipYRef.current})`,
                      }}
                    />
                  )}
                >
                  <div className="relative group w-52 cursor-pointer border border-base-200 rounded-lg overflow-hidden">
                    <img src={img} alt={p.title} className="w-full h-full object-contain" />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-0.5">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      <span className="text-white text-xs font-medium">Preview</span>
                    </div>
                  </div>
                </PhotoView>
              ))}
            </div>
          </PhotoProvider>
        )}

        {/* Info table */}
        <table className="w-full border border-base-200 rounded-lg overflow-hidden mb-6">
          <tbody className="divide-y divide-base-200">
            <tr>
              <td className="bg-base-200 text-sm text-gray-500 px-4 py-2 w-48 font-medium">Price</td>
              <td className="px-4 py-2 text-sm font-bold">${p.price}</td>
              <td className="bg-base-200 text-sm text-gray-500 px-4 py-2 w-48 font-medium">Discount</td>
              <td className="px-4 py-2 text-sm">{p.discountPercentage?.toFixed(2)}%</td>
              <td className="bg-base-200 text-sm text-gray-500 px-4 py-2 w-32 font-medium">Rating</td>
              <td className="px-4 py-2"><StarRating rating={p.rating} /></td>
            </tr>
            <tr>
              <td className="bg-base-200 text-sm text-gray-500 px-4 py-2 font-medium">Stock</td>
              <td className="px-4 py-2">
                <span className={`badge badge-sm whitespace-nowrap ${p.stock > 10 ? 'badge-success' : 'badge-error'} text-white`}>
                  {p.stock > 10 ? 'In Stock' : 'Low Stock'} ({p.stock} in stock)
                </span>
              </td>
              <td className="bg-base-200 text-sm text-gray-500 px-4 py-2 font-medium">Brand</td>
              <td className="px-4 py-2 text-sm">{p.brand}</td>
              <td className="bg-base-200 text-sm text-gray-500 px-4 py-2 font-medium">SKU</td>
              <td className="px-4 py-2 text-sm font-mono">{p.sku}</td>
            </tr>
            <tr>
              <td className="bg-base-200 text-sm text-gray-500 px-4 py-2 font-medium">Weight</td>
              <td className="px-4 py-2 text-sm">{p.weight}g</td>
              <td className="bg-base-200 text-sm text-gray-500 px-4 py-2 font-medium">Dimensions</td>
              <td className="px-4 py-2 text-sm">
                {p.dimensions ? `${p.dimensions.width} x ${p.dimensions.height} x ${p.dimensions.depth} mm` : '—'}
              </td>
              <td className="bg-base-200 text-sm text-gray-500 px-4 py-2 font-medium">Warranty</td>
              <td className="px-4 py-2 text-sm">{p.warrantyInformation}</td>
            </tr>
            <tr>
              <td className="bg-base-200 text-sm text-gray-500 px-4 py-2 font-medium">Shipping</td>
              <td className="px-4 py-2 text-sm">{p.shippingInformation}</td>
              <td className="bg-base-200 text-sm text-gray-500 px-4 py-2 font-medium">Return Policy</td>
              <td className="px-4 py-2 text-sm">{p.returnPolicy}</td>
              <td className="bg-base-200 text-sm text-gray-500 px-4 py-2 font-medium">Minimum Order Quantity</td>
              <td className="px-4 py-2 text-sm">{p.minimumOrderQuantity}</td>
            </tr>
          </tbody>
        </table>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-xl px-4 py-2 font-semibold">Description</h3>
          <p className="px-4 py-2 text-sm text-gray-400">{p.description}</p>
        </div>

        {/* Tags */}
        {p.tags?.length > 0 && (
          <div className="mb-12 px-4">
            <h4 className="font-semibold mb-4 text-xl">Tags</h4>
            <div className="flex gap-2 flex-wrap">
              {p.tags.map((tag) => (
                <span key={tag} className="badge badge-outline badge-sm">{tag}</span>
              ))}
            </div>
          </div>
        )}

        {/* Reviews */}
        {p.reviews?.length > 0 && (
          <div className="px-4">
            <h4 className="font-semibold mb-2 text-xl">Reviews</h4>
            <div className="flex flex-col divide-y divide-base-200">
              {p.reviews.map((r, i) => (
                <div key={i} className="py-3 flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <StarRating rating={r.rating} />
                      <span className="font-semibold text-sm">{r.reviewerName}</span>
                    </div>
                    <p className="text-sm text-gray-500">{r.comment}</p>
                  </div>
                  <span className="text-xs text-gray-400 shrink-0 ml-4">
                    {new Date(r.date).toLocaleDateString('en-GB')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
