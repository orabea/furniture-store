import { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { productService } from '../services/api'
import { Loader, Alert } from '../components/ui/UI'
import './ProductDetail.css'

const CATEGORY_LABELS = {
  living_room: 'غرفة المعيشة',
  bedroom:     'غرفة النوم',
  dining_room: 'غرفة الأكل',
  office:      'مكتب',
  outdoor:     'خارجي',
  kids:        'أطفال',
}

const PLACEHOLDER = '/sofa.jpg'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct]     = useState(null)
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState('')
  const [activeImg, setActiveImg] = useState(0)

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await productService.getById(id)
        setProduct(data)
        setActiveImg(0)
      } catch {
        setError('المنتج غير موجود أو حدث خطأ')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  // Always call hooks at top level — use product safely inside
  const images = product?.images?.length ? product.images : [PLACEHOLDER]
  const total  = images.length

  const prev = useCallback(() => setActiveImg(i => (i - 1 + total) % total), [total])
  const next = useCallback(() => setActiveImg(i => (i + 1) % total), [total])

  // Keyboard navigation
  useEffect(() => {
    if (total <= 1) return
    const handler = (e) => {
      if (e.key === 'ArrowLeft')  next()
      if (e.key === 'ArrowRight') prev()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [total, prev, next])

  // Touch swipe
  const touchStart = useCallback((e) => {
    const x = e.touches[0].clientX
    const onEnd = (ev) => {
      const diff = x - ev.changedTouches[0].clientX
      if (Math.abs(diff) > 50) diff > 0 ? next() : prev()
      window.removeEventListener('touchend', onEnd)
    }
    window.addEventListener('touchend', onEnd)
  }, [prev, next])

  if (loading) return <Loader text="جاري تحميل المنتج..." />
  if (error) return (
    <div className="detail-error">
      <Alert type="error" message={error} />
      <Link to="/" className="back-link">← العودة للمنتجات</Link>
    </div>
  )

  const hasDiscount = product.discountPrice > 0
  const saving      = hasDiscount ? product.price - product.discountPrice : 0

  return (
    <div className="detail-page">
      <div className="detail-container">

        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/" className="bc-link">المنتجات</Link>
          <span className="bc-sep">›</span>
          <span className="bc-current">{product.name}</span>
        </nav>

        <div className="detail-grid">

          {/* ── Gallery ── */}
          <div className="detail-images">

            {/* Main image */}
            <div className="main-image-wrap" onTouchStart={total > 1 ? touchStart : undefined}>
              <img
                key={activeImg}
                src={images[activeImg]}
                alt={`${product.name} - ${activeImg + 1}`}
                className="main-image gallery-img"
              />

              {hasDiscount && (
                <span className="detail-badge">وفّر {saving.toLocaleString()} ج.م</span>
              )}

              {total > 1 && (
                <span className="img-counter">{activeImg + 1} / {total}</span>
              )}

              {total > 1 && (
                <>
                  <button className="gallery-arrow gallery-arrow--prev" onClick={prev} aria-label="السابق">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                  </button>
                  <button className="gallery-arrow gallery-arrow--next" onClick={next} aria-label="التالي">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="15 18 9 12 15 6"/>
                    </svg>
                  </button>
                </>
              )}
            </div>

            {/* Dot indicators */}
            {total > 1 && (
              <div className="gallery-dots">
                {images.map((_, i) => (
                  <button
                    key={i}
                    className={`gallery-dot ${activeImg === i ? 'active' : ''}`}
                    onClick={() => setActiveImg(i)}
                    aria-label={`صورة ${i + 1}`}
                  />
                ))}
              </div>
            )}

            {/* Thumbnails */}
            {total > 1 && (
              <div className="thumbs">
                {images.map((img, i) => (
                  <button key={i} className={`thumb ${activeImg === i ? 'active' : ''}`} onClick={() => setActiveImg(i)}>
                    <img src={img} alt={`صورة ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Info ── */}
          <div className="detail-info">
            <span className="detail-category">{CATEGORY_LABELS[product.category]}</span>
            <h1 className="detail-name">{product.name}</h1>

            {/* <div className="detail-price-block">
              {hasDiscount ? (
                <>
                  <span className="detail-price-main">{product.discountPrice.toLocaleString()} ج.م</span>
                  <span className="detail-price-old">{product.price.toLocaleString()} ج.م</span>
                </>
              ) : (
                <span className="detail-price-main">{product.price.toLocaleString()} ج.م</span>
              )}
            </div> */}

            <div className="detail-divider" />
            <p className="detail-desc">{product.description}</p>

            <div className="detail-specs">
              {product.material && (
                <div className="spec-row">
                  <span className="spec-label">المادة</span>
                  <span className="spec-value">{product.material}</span>
                </div>
              )}
              {product.color && (
                <div className="spec-row">
                  <span className="spec-label">اللون</span>
                  <span className="spec-value">{product.color}</span>
                </div>
              )}
              {product.dimensions && Object.keys(product.dimensions).length > 0 && (
                <div className="spec-row">
                  <span className="spec-label">الأبعاد</span>
                  <span className="spec-value">
                    {[
                      product.dimensions.width  && `عرض ${product.dimensions.width}`,
                      product.dimensions.height && `ارتفاع ${product.dimensions.height}`,
                      product.dimensions.depth  && `عمق ${product.dimensions.depth}`,
                    ].filter(Boolean).join(' × ')} {product.dimensions.unit || 'سم'}
                  </span>
                </div>
              )}
              <div className="spec-row">
                <span className="spec-label">المخزون</span>
                <span className={`spec-value ${product.stock === 0 ? 'out-of-stock' : ''}`}>
                  {product.stock > 0 ? `${product.stock} قطعة متاحة` : 'غير متوفر'}
                </span>
              </div>
            </div>

            <div className="detail-divider" />

            <div className="detail-actions">
              {/* <button className="btn-add-cart" disabled={product.stock === 0}>
                {product.stock > 0 ? 'أضف إلى السلة' : 'غير متوفر'}
              </button> */}
              <Link to="/" className="btn-back">← العودة</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}