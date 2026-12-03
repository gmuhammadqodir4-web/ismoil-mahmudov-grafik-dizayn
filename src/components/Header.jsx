import React from 'react';
import '../index.css';

const Header = () => {
  return (
    <header className="site-header">
      <div className="header-container">
        {/* Chap taraf: Logo va tavsif */}
        <div className="header-left">
          <a href="/" className="logo">
            <span className="logo-main">
              ISM<span className="logo-icon">O</span>IL
            </span>
            <span className="logo-sub">MAHMUDJONOV</span>
          </a>
          <p className="header-tagline">
            3 yildan ortiq tajribaga ega <br />
            grafik dizayner
          </p>
        </div>

        {/* O'ng taraf: Aloqa ma'lumotlari */}
        <div className="header-right">
          <div className="contact-info">
            <span className="contact-label">Biz bilan bog'laning:</span>
            <a href="tel:+998998213391" className="contact-phone">
              +998 99 821 33 91
            </a>
          </div>
          <a href="tel:+998998213391" className="phone-icon-box" aria-label="Qo'ng'iroq qilish">
            {/* Telefon ikonkasi (SVG) */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
              <line x1="12" y1="18" x2="12.01" y2="18"></line>
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;