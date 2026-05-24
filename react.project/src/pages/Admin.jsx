import { useState, useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { productService } from '../services/api'
import { Input, GoldButton, Alert, Loader } from '../components/ui/UI'
import './Admin.css'

const CATEGORIES = [
  { value: 'living_room', label: 'غرفة المعيشة' },
  { value: 'bedroom',     label: 'غرفة النوم' },
  { value: 'dining_room', label: 'غرفة الأكل' },
  { value: 'office',      label: 'مكتب' },
  { value: 'outdoor',     label: 'خارجي' },
  { value: 'kids',        label: 'أطفال' },
]

const EMPTY_FORM = {
  name: '', description: '', price: '', discountPrice: '',
  category: 'living_room', stock: '', material: '', color: '',
  images: '', dimWidth: '', dimHeight: '', dimDepth: '',
}

function buildPayload(form) {
  return {
    name:          form.name,
    description:   form.description,
    price:         Number(form.price),
    category:      form.category,
    stock:         Number(form.stock) || 0,
    discountPrice: form.discountPrice ? Number(form.discountPrice) : 0,
    ...(form.material && { material: form.material }),
    ...(form.color    && { color: form.color }),
    ...(form.images   && { images: form.images.split('\n').map(s => s.trim()).filter(Boolean) }),
    ...((form.dimWidth || form.dimHeight || form.dimDepth) && {
      dimensions: {
        ...(form.dimWidth  && { width:  Number(form.dimWidth) }),
        ...(form.dimHeight && { height: Number(form.dimHeight) }),
        ...(form.dimDepth  && { depth:  Number(form.dimDepth) }),
        unit: 'cm',
      }
    }),
  }
}

// ── Edit Modal ────────────────────────────────
function EditModal({ product, onClose, onSaved }) {
  const [form, setForm]   = useState({
    name:          product.name             || '',
    description:   product.description      || '',
    price:         product.price            || '',
    discountPrice: product.discountPrice    || '',
    category:      product.category         || 'living_room',
    stock:         product.stock            ?? '',
    material:      product.material         || '',
    color:         product.color            || '',
    images:        (product.images || []).join('\n'),
    dimWidth:      product.dimensions?.width  || '',
    dimHeight:     product.dimensions?.height || '',
    dimDepth:      product.dimensions?.depth  || '',
  })
  const [saving, setSaving] = useState(false)
  const [error, setError]   = useState('')

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSave = async (e) => {
    e.preventDefault()
    if (!form.name || !form.description || !form.price) {
      setError('يرجى ملء الحقول المطلوبة')
      return
    }
    setSaving(true)
    setError('')
    try {
      const { data } = await productService.update(product._id, buildPayload(form))
      onSaved(data)
      onClose()
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ أثناء التعديل')
    } finally {
      setSaving(false)
    }
  }

  const handleBackdrop = (e) => { if (e.target === e.currentTarget) onClose() }

  return (
    <div className="modal-backdrop" onClick={handleBackdrop}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">تعديل المنتج</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form className="modal-form" onSubmit={handleSave}>
          <Alert type="error" message={error} />

          <div className="modal-section">
            <p className="modal-section-label">المعلومات الأساسية</p>
            <div className="form-grid">
              <div className="col-full">
                <Input label="الاسم *" name="name" value={form.name} onChange={handleChange} />
              </div>
              <div className="col-full">
                <label className="field-label">الوصف *</label>
                <textarea className="field-input field-textarea" name="description"
                  value={form.description} onChange={handleChange} rows={3} />
              </div>
              <div>
                <label className="field-label">الفئة</label>
                <select className="field-input" name="category" value={form.category} onChange={handleChange}>
                  {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
              <Input label="المخزون" name="stock" type="number" value={form.stock} onChange={handleChange} />
            </div>
          </div>

          <div className="modal-section">
            <p className="modal-section-label">السعر</p>
            <div className="form-grid">
              <Input label="السعر الأصلي *" name="price"         type="number" value={form.price}         onChange={handleChange} />
              <Input label="سعر الخصم"      name="discountPrice" type="number" value={form.discountPrice} onChange={handleChange} />
            </div>
          </div>

          <div className="modal-section">
            <p className="modal-section-label">التفاصيل</p>
            <div className="form-grid">
              <Input label="المادة" name="material" value={form.material} onChange={handleChange} />
              <Input label="اللون"  name="color"    value={form.color}    onChange={handleChange} />
            </div>
          </div>

          <div className="modal-section">
            <p className="modal-section-label">الأبعاد (سم)</p>
            <div className="form-grid form-grid-3">
              <Input label="العرض"    name="dimWidth"  type="number" value={form.dimWidth}  onChange={handleChange} />
              <Input label="الارتفاع" name="dimHeight" type="number" value={form.dimHeight} onChange={handleChange} />
              <Input label="العمق"    name="dimDepth"  type="number" value={form.dimDepth}  onChange={handleChange} />
            </div>
          </div>

          <div className="modal-section">
            <p className="modal-section-label">الصور (كل رابط في سطر)</p>
            <textarea className="field-input field-textarea" name="images"
              value={form.images} onChange={handleChange} rows={3}
              placeholder="/image.jpg أو https://example.com/img.jpg" />
            {form.images && (
              <div className="img-previews" style={{ marginTop: '0.8rem' }}>
                {form.images.split('\n').filter(Boolean).map((url, i) => (
                  <div key={i} className="img-preview">
                    <img src={url.trim()} alt={`preview ${i+1}`}
                      onError={e => { e.target.style.opacity = '0.2' }} />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="modal-actions">
            <GoldButton type="submit" loading={saving}>حفظ التعديلات</GoldButton>
            <button type="button" className="btn-reset" onClick={onClose}>إلغاء</button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ── Main Admin Page ───────────────────────────
export default function Admin() {
  const { user, isAdmin, loading: authLoading } = useAuth()

  const [form, setForm]             = useState(EMPTY_FORM)
  const [products, setProducts]     = useState([])
  const [loadingP, setLoadingP]     = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess]       = useState('')
  const [error, setError]           = useState('')
  const [tab, setTab]               = useState('add')
  const [deletingId, setDeletingId] = useState(null)
  const [editProduct, setEditProduct] = useState(null)

  const loadProducts = async () => {
    setLoadingP(true)
    try {
      const { data } = await productService.getAll({ limit: 50 })
      setProducts(data.data)
    } catch { /* ignore */ }
    finally { setLoadingP(false) }
  }

  useEffect(() => { if (isAdmin) loadProducts() }, [isAdmin])

  if (authLoading) return <Loader />
  if (!user || !isAdmin) return <Navigate to="/" replace />

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(''); setSuccess('')
    if (!form.name || !form.description || !form.price || !form.category) {
      setError('يرجى ملء الحقول المطلوبة: الاسم، الوصف، السعر، الفئة')
      return
    }
    setSubmitting(true)
    try {
      await productService.create(buildPayload(form))
      setSuccess('✓ تم إضافة المنتج بنجاح')
      setForm(EMPTY_FORM)
      loadProducts()
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ أثناء الإضافة')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا المنتج؟')) return
    setDeletingId(id)
    try {
      await productService.remove(id)
      setProducts(p => p.filter(x => x._id !== id))
    } catch {
      alert('حدث خطأ أثناء الحذف')
    } finally {
      setDeletingId(null)
    }
  }

  const handleSaved = (updated) => {
    setProducts(prev => prev.map(p => p._id === updated._id ? updated : p))
  }

  return (
    <div className="admin-page">
      <div className="admin-container">

        {editProduct && (
          <EditModal product={editProduct} onClose={() => setEditProduct(null)} onSaved={handleSaved} />
        )}

        <div className="admin-header">
          <div>
            <p className="admin-eyebrow">لوحة التحكم</p>
            <h1 className="admin-title">إدارة المنتجات</h1>
          </div>
          <div className="admin-tabs">
            <button className={`atab ${tab === 'add'  ? 'active' : ''}`} onClick={() => setTab('add')}>+ إضافة منتج</button>
            <button className={`atab ${tab === 'list' ? 'active' : ''}`} onClick={() => setTab('list')}>المنتجات ({products.length})</button>
          </div>
        </div>

        {/* ── ADD FORM ── */}
        {tab === 'add' && (
          <form className="admin-form" onSubmit={handleSubmit}>
            <Alert type="error"   message={error} />
            <Alert type="success" message={success} />

            <div className="form-section">
              <h2 className="section-title">المعلومات الأساسية</h2>
              <div className="form-grid">
                <div className="col-full">
                  <Input label="اسم المنتج *" name="name" placeholder="أريكة عصرية" value={form.name} onChange={handleChange} />
                </div>
                <div className="col-full">
                  <label className="field-label">الوصف *</label>
                  <textarea className="field-input field-textarea" name="description"
                    placeholder="وصف تفصيلي للمنتج..." value={form.description} onChange={handleChange} rows={3} />
                </div>
                <div>
                  <label className="field-label">الفئة *</label>
                  <select className="field-input" name="category" value={form.category} onChange={handleChange}>
                    {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
                <Input label="المخزون" name="stock" type="number" placeholder="0" value={form.stock} onChange={handleChange} />
              </div>
            </div>

            <div className="form-section">
              <h2 className="section-title">السعر</h2>
              <div className="form-grid">
                <Input label="السعر الأصلي (ج.م) *" name="price"         type="number" placeholder="3500" value={form.price}         onChange={handleChange} />
                <Input label="سعر الخصم (ج.م)"       name="discountPrice" type="number" placeholder="2999" value={form.discountPrice} onChange={handleChange} />
              </div>
            </div>

            <div className="form-section">
              <h2 className="section-title">التفاصيل</h2>
              <div className="form-grid">
                <Input label="المادة" name="material" placeholder="خشب، قماش..." value={form.material} onChange={handleChange} />
                <Input label="اللون"  name="color"    placeholder="بيج، رمادي..." value={form.color}    onChange={handleChange} />
              </div>
            </div>

            <div className="form-section">
              <h2 className="section-title">الأبعاد (سم) — اختياري</h2>
              <div className="form-grid form-grid-3">
                <Input label="العرض"    name="dimWidth"  type="number" placeholder="200" value={form.dimWidth}  onChange={handleChange} />
                <Input label="الارتفاع" name="dimHeight" type="number" placeholder="85"  value={form.dimHeight} onChange={handleChange} />
                <Input label="العمق"    name="dimDepth"  type="number" placeholder="90"  value={form.dimDepth}  onChange={handleChange} />
              </div>
            </div>

            <div className="form-section">
              <h2 className="section-title">الصور</h2>
              <label className="field-label">روابط الصور (كل رابط في سطر)</label>
              <textarea className="field-input field-textarea" name="images"
                placeholder={`https://example.com/image1.jpg\n/sofa.jpg`}
                value={form.images} onChange={handleChange} rows={3} />
              <p className="field-hint">يمكنك استخدام روابط خارجية أو مسارات من الـ public folder مثل /sofa.jpg</p>
              {form.images && (
                <div className="img-previews" style={{ marginTop: '0.8rem' }}>
                  {form.images.split('\n').filter(Boolean).map((url, i) => (
                    <div key={i} className="img-preview">
                      <img src={url.trim()} alt={`preview ${i+1}`} onError={e => { e.target.style.opacity = '0.2' }} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="form-actions">
              <GoldButton type="submit" loading={submitting}>إضافة المنتج</GoldButton>
              <button type="button" className="btn-reset"
                onClick={() => { setForm(EMPTY_FORM); setError(''); setSuccess('') }}>
                مسح الحقول
              </button>
            </div>
          </form>
        )}

        {/* ── PRODUCTS LIST ── */}
        {tab === 'list' && (
          <div className="admin-list">
            {loadingP ? <Loader /> : products.length === 0 ? (
              <div className="empty-state">
                <p>لا توجد منتجات بعد</p>
                <button className="auth-link" onClick={() => setTab('add')}>أضف أول منتج</button>
              </div>
            ) : (
              <div className="product-table">
                <div className="table-head">
                  <span>المنتج</span>
                  <span>الفئة</span>
                  <span>السعر</span>
                  <span>المخزون</span>
                  <span>إجراءات</span>
                </div>
                {products.map(p => (
                  <div key={p._id} className="table-row">
                    <div className="row-product">
                      <div className="row-img">
                        <img src={p.images?.[0] || '/placeholder.jpg'} alt={p.name}
                          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=80&q=60' }} />
                      </div>
                      <div>
                        <p className="row-name">{p.name}</p>
                        <p className="row-desc">{p.description?.slice(0, 50)}...</p>
                      </div>
                    </div>

                    <span className="row-cat">{CATEGORIES.find(c => c.value === p.category)?.label}</span>

                    <div className="row-price">
                      {p.discountPrice > 0
                        ? <><span className="price-gold">{p.discountPrice.toLocaleString()}</span><span className="price-crossed">{p.price.toLocaleString()}</span></>
                        : <span className="price-gold">{p.price.toLocaleString()} ج.م</span>
                      }
                    </div>

                    <span className={`row-stock ${p.stock === 0 ? 'out' : ''}`}>{p.stock}</span>

                    <div className="row-actions">
                      <button className="btn-edit" onClick={() => setEditProduct(p)} title="تعديل">✏️</button>
                      <button className="btn-delete" onClick={() => handleDelete(p._id)}
                        disabled={deletingId === p._id} title="حذف">
                        {deletingId === p._id ? '...' : '🗑'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
