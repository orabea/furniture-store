import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-glow" aria-hidden="true" />

      <div className="footer-inner">

        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">Rich</div>
          <p className="footer-tagline">أثاث يعكس ذوقك الرفيع</p>
          <p className="footer-about">
            نقدم أرقى قطع الأثاث المصنوعة بعناية فائقة،
            لنمنح مساحتك لمسة من الفخامة والأناقة التي تستحقها.
          </p>

          {/* Social */}
          <div className="footer-socials">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Facebook"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
              <span>Facebook</span>
            </a>

            <a
              href="mailto:orabea090@gmail.com"
              className="social-link"
              aria-label="Email"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              <span>orabea090@gmail.com</span>
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider-v" aria-hidden="true" />

        {/* Branches */}
        <div className="footer-branches">
          <h3 className="footer-section-title">فروعنا</h3>

          {/* Egypt */}
          <div className="branch-card">
            <div className="branch-flag">🇪🇬</div>
            <div className="branch-info">
              <p className="branch-country">مصر — دمياط</p>
              <p className="branch-address">طريق رأس البر، دمياط</p>
              <a href="tel:+201115856333" className="branch-phone">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.24h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17z"/>
                </svg>
                +201115856333
              </a>
              <p />
              <a href="tel:+01069335594" className="branch-phone">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.24h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17z"/>
                </svg>
                +01069335594
              </a>
            </div>
          </div>

          {/* Saudi */}
          <div className="branch-card">
            <div className="branch-flag">🇸🇦</div>
            <div className="branch-info">
              <p className="branch-country">السعودية — جدة - بريمان</p>
              <p className="branch-address">جدة، المملكة العربية السعودية</p>
              <a href="tel:+966512345678" className="branch-phone">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.24h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17z"/>
                </svg>
                +966 55 121 2739
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider-v" aria-hidden="true" />

        {/* Contact */}
        <div className="footer-contact">
          <h3 className="footer-section-title">تواصل معنا</h3>

          <div className="contact-items">
            <a href="mailto:orabea090@gmail.com" className="contact-item">
              <div className="contact-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </div>
              <div>
                <p className="contact-label">البريد الإلكتروني</p>
                <p className="contact-value">orabea090@gmail.com</p>
              </div>
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <div className="contact-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </div>
              <div>
                <p className="contact-label">فيسبوك</p>
                <p className="contact-value">Rich Furniture</p>
              </div>
            </a>

            <div className="contact-item">
              <div className="contact-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div>
                <p className="contact-label">ساعات العمل</p>
                <p className="contact-value">السبت – الخميس، ٩ص – ١٠م</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p className="footer-copy">© {year} Rich. جميع الحقوق محفوظة.</p>
          <div className="footer-bottom-links">
            <span>سياسة الخصوصية</span>
            <span className="dot">·</span>
            <span>الشروط والأحكام</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
