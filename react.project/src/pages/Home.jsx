import { useState, useEffect, useCallback } from 'react'
import { productService } from '../services/api'
import ProductCard from '../components/product/ProductCard'
import { Loader, Alert } from '../components/ui/UI'
import './Home.css'

const CATEGORIES = [
  { value: '', label: 'الكل' },
  { value: 'living_room', label: 'غرفة المعيشة' },
  { value: 'bedroom', label: 'غرفة النوم' },
  { value: 'dining_room', label: 'غرفة الأكل' },
  { value: 'office', label: 'مكتب' },
  { value: 'outdoor', label: 'خارجي' },
  { value: 'kids', label: 'أطفال' },
]

export default function Home() {
  const [products, setProducts] = useState([])
  const [meta, setMeta]         = useState(null)
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')
  const [filters, setFilters]   = useState({ category: '', search: '', page: 1, limit: 12 })

  const loadProducts = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== ''))
      const { data } = await productService.getAll(params)
      setProducts(data.data)
      setMeta(data.meta)
    } catch {
      setError('حدث خطأ أثناء تحميل المنتجات')
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => { loadProducts() }, [loadProducts])

  const setCategory = (cat) => setFilters(f => ({ ...f, category: cat, page: 1 }))
  const setSearch   = (s)   => setFilters(f => ({ ...f, search: s, page: 1 }))
  const setPage     = (p)   => setFilters(f => ({ ...f, page: p }))

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
           {/* <p className="hero-eyebrow">مجموعة 2025</p> */}
          <h1 className="hero-title">
            أثاث يعكس<br />
            <em>ذوقك الرفيع</em>
          </h1>
          <p className="hero-sub">
            قطع فاخرة مصنوعة بعناية — لمساحات تستحق الاهتمام
          </p>
          {/* Logo */}
          <div className="hero-logo-wrap">
            <img
              src="/logo.jpg"
              alt="شعار الشركة"
              className="hero-logo"
              onError={e => { e.target.style.display = 'none' }}
            />
          </div>
         
        </div>
        <div className="hero-deco" aria-hidden="true">
          <span>Rich</span>
        </div>
      </section>

      {/* Filters */}
      <section className="filters-section">
        <div className="container">
          <div className="filters-bar">
            <div className="category-pills">
              {CATEGORIES.map(c => (
                <button
                  key={c.value}
                  className={`pill ${filters.category === c.value ? 'active' : ''}`}
                  onClick={() => setCategory(c.value)}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="search-wrap">
              <span className="search-icon">⌕</span>
              <input
                type="text"
                placeholder="ابحث عن منتج..."
                className="search-input"
                value={filters.search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section">
        <div className="container">
          {error && <Alert type="error" message={error} />}

          {loading ? (
            <Loader />
          ) : products.length === 0 ? (
            <div className="empty-state">
              <p className="empty-icon">◇</p>
              <p>لا توجد منتجات في هذه الفئة</p>
            </div>
          ) : (
            <>
              <div className="products-grid">
                {products.map((p, i) => (
                  <div key={p._id} style={{ animationDelay: `${i * 0.07}s` }}>
                    <ProductCard product={p} />
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {meta && meta.totalPages > 1 && (
                <div className="pagination">
                  {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map(p => (
                    <button
                      key={p}
                      className={`page-btn ${filters.page === p ? 'active' : ''}`}
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  )
}
