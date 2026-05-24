import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Input, GoldButton, Alert } from '../components/ui/UI.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import '../context/Auth.css'

export default function Login() {
  const { login } = useAuth()
  const navigate  = useNavigate()
  const [form, setForm]       = useState({ email: '', password: '' })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      setError('يرجى ملء جميع الحقول')
      return
    }
    setLoading(true)
    setError('')
    try {
      await login(form)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'الإيميل أو كلمة المرور غير صحيحة')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">Rich</div>
          <h1 className="auth-title">مرحباً بعودتك</h1>
          <p className="auth-sub">سجّل دخولك للمتابعة</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <Alert type="error" message={error} />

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
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
            dir="ltr"
          />

          <GoldButton type="submit" fullWidth loading={loading}>
            تسجيل الدخول
          </GoldButton>
        </form>

        <p className="auth-footer">
          ليس لديك حساب؟{' '}
          <Link to="/register" className="auth-link">سجّل الآن</Link>
        </p>
      </div>

      <div className="auth-deco" aria-hidden="true" />
    </div>
  )
}
