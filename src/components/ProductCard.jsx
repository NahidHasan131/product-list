import { useDeleteProductMutation } from '../store/productsApi'

export default function ProductCard({ product, onEdit }) {
  const [deleteProduct, { isLoading }] = useDeleteProductMutation()

  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <figure className="h-48 overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover"
        />
      </figure>
      <div className="card-body p-4">
        <h2 className="card-title text-sm">{product.title}</h2>
        <p className="text-xs text-gray-500 line-clamp-2">{product.description}</p>
        <div className="flex justify-between items-center mt-2">
          <span className="text-primary font-bold">${product.price}</span>
          <span className="badge badge-secondary text-xs">{product.category}</span>
        </div>
        <div className="flex gap-1 mt-1 text-xs text-gray-400">
          <span>⭐ {product.rating}</span>
          <span>| Stock: {product.stock}</span>
        </div>
        <div className="card-actions justify-end mt-2 gap-2">
          <button
            className="btn btn-sm btn-outline btn-info"
            onClick={() => onEdit(product)}
          >
            Edit
          </button>
          <button
            className="btn btn-sm btn-outline btn-error"
            onClick={() => deleteProduct(product.id)}
            disabled={isLoading}
          >
            {isLoading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}
