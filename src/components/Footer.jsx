import React from 'react';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        
        {/* Chap taraf: Logo va tavsif */}
        <div className="footer-left">
          <a href="/" className="logo">
            <span className="logo-main">
              ISM<span className="logo-icon">O</span>IL
            </span>
            <span className="logo-sub">MAHMUDJONOV</span>
          </a>
          <p className="footer-tagline">
            3 yildan ortiq tajribaga ega <br />
            grafik dizayner
          </p>
        </div>

        {/* O'rta va O'ng qismni o'rab turuvchi quti */}
        <div className="footer-right-group">
          {/* Ijtimoiy tarmoq ikonkalari */}
          <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon-box" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>

            <a href="https://t.me" target="_blank" rel="noopener noreferrer" className="social-icon-box" aria-label="Telegram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </a>

            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon-box" aria-label="YouTube">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"></path>
                <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor"></polygon>
              </svg>
            </a>
          </div>

          {/* Telefon raqami va aloqa matni */}
          <div className="footer-contact">
            <div className="contact-info">
              <span className="contact-label">Biz bilan bog'laning:</span>
              <a href="tel:+998998213391" className="contact-phone">
                +998 99 821 33 91
              </a>
            </div>
            <a href="tel:+998998213391" className="phone-icon-box" aria-label="Qo'ng'iroq qilish">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                <line x1="12" y1="18" x2="12.01" y2="18"></line>
              </svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;