import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { Input, GoldButton, Alert } from '../components/ui/UI.jsx'
import '../context/Auth.css'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm]       = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.password) {
      setError('يرجى ملء جميع الحقول')
      return
    }
    if (form.password.length < 8) {
      setError('كلمة المرور يجب أن تكون 8 أحرف على الأقل')
      return
    }
    if (form.password !== form.confirm) {
      setError('كلمة المرور غير متطابقة')
      return
    }
    setLoading(true)
    setError('')
    try {
      await register({ name: form.name, email: form.email, password: form.password })
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ أثناء التسجيل')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">Rich</div>
          <h1 className="auth-title">إنشاء حساب جديد</h1>
          <p className="auth-sub">انضم إلى عالم الأثاث الفاخر</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <Alert type="error" message={error} />

          <Input
            label="الاسم الكامل"
            type="text"
            name="name"
            placeholder="أحمد محمد"
            value={form.name}
            onChange={handleChange}
          />

          <Input
            label="البريد الإلكتروني"
            type="email"
            name="email"
            placeholder="example@email.com"
            value={form.email}
            onChange={handleChange}
            dir="ltr"
          />

          <Input
            label="كلمة المرور"
            type="password"
            name="password"
            placeholder="8 أحرف على الأقل"
            value={form.password}
            onChange={handleChange}
            dir="ltr"
          />

          <Input
            label="تأكيد كلمة المرور"
            type="password"
            name="confirm"
            placeholder="••••••••"
            value={form.confirm}
            onChange={handleChange}
            dir="ltr"
          />

          <GoldButton type="submit" fullWidth loading={loading}>
            إنشاء الحساب
          </GoldButton>
        </form>

        <p className="auth-footer">
          لديك حساب بالفعل؟{' '}
          <Link to="/login" className="auth-link">سجّل الدخول</Link>
        </p>
      </div>

      <div className="auth-deco" aria-hidden="true" />
    </div>
  )
}
