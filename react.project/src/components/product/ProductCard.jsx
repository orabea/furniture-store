import { Link } from 'react-router-dom'
import './ProductCard.css'

const CATEGORY_LABELS = {
  living_room: 'غرفة المعيشة',
  bedroom: 'غرفة النوم',
  dining_room: 'غرفة الأكل',
  office: 'مكتب',
  outdoor: 'خارجي',
  kids: 'أطفال',
}

const PLACEHOLDER = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80'

export default function ProductCard({ product }) {
  const image = product.images?.[0] || PLACEHOLDER
  const hasDiscount = product.discountPrice > 0

  return (
    <Link to={`/products/${product._id}`} className="product-card">
      <div className="card-image-wrap">
        <img src={image} alt={product.name} loading="lazy" />
        <div className="card-overlay" />
        {hasDiscount && (
          <span className="card-badge">
            خصم {Math.round((1 - product.discountPrice / product.price) * 100)}%
          </span>
        )}
        <span className="card-category">{CATEGORY_LABELS[product.category] || product.category}</span>
      </div>

      <div className="card-body">
        <h3 className="card-name">{product.name}</h3>
        <p className="card-desc">{product.description}</p>

        <div className="card-footer">
          {/* <div className="card-price"> */}
            {/* {hasDiscount ? ( */}
              <>
                {/* <span className="price-current">{product.discountPrice.toLocaleString()} ج.م</span>
                <span className="price-old">{product.price.toLocaleString()}</span> */}
              </>
            {/* ) : ( */}
              {/* <span className="price-current">{product.price.toLocaleString()} ج.م</span> */}
            {/* )} */}
          {/* </div> */}
          <span className="card-arrow">←</span>
        </div>
      </div>
    </Link>
  )
}
