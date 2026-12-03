import React from 'react';

const MasterClass = () => {
  return (
    <section className="mc-section">
      <div className="mc-container">
        
        {/* Yuqori chiziq va ikonka */}
        <div className="mc-header">
          <div className="mc-top-indicator">
            <svg width="16" height="18" viewBox="0 0 16 18" fill="none" stroke="#ffffff" strokeWidth="1.5">
              <path d="M2 2H11L14 5V16H2V2Z" />
              <line x1="5" y1="7" x2="11" y2="7" />
              <line x1="5" y1="10" x2="11" y2="10" />
              <line x1="5" y1="13" x2="8" y2="13" />
            </svg>
            <span className="mc-line"></span>
            <span className="mc-dot"></span>
            <span className="mc-dash"></span>
          </div>

          <h2 className="mc-title">
            <strong>3 kunlik Master-Klassda</strong>
            <span>siz quyidagi bilimlarga ega bo‘lasiz:</span>
          </h2>
        </div>

        {/* 3 ustunli asosiy setka (2 qator, 3 ustun) */}
        <div className="mc-grid">
          
          {/* 1-ustun, 1-qator */}
          <div className="mc-cell">
            <span className="circle-check">✓</span>
            <p>Grafik dizayner bo‘lish uchun nimalarni bilish kerak</p>
          </div>

          {/* 2-ustun, 1-qator */}
          <div className="mc-cell">
            <span className="circle-check">✓</span>
            <p>Fotoshopdagi boshlang‘ich barcha elementlarni qo‘llash</p>
          </div>

          {/* 3-ustun, 1-qator */}
          <div className="mc-cell">
            <span className="circle-check">✓</span>
            <p>Rasmlarni PNG holatga o‘tkazish (Orqa fonni kesish)</p>
          </div>

          {/* 1-ustun, 2-qator (Bonus va Sovg'a) */}
          <div className="mc-cell bonus-cell">
            <div className="bonus-left">
              <span className="circle-check">✓</span>
              <p>Bonus</p>
            </div>
            <div className="gift-box">
              {/* Qora va oltin rangli sovg'a qutisi */}
              <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
                <rect x="12" y="26" width="40" height="30" rx="3" fill="#1e2229" />
                <rect x="10" y="20" width="44" height="8" rx="2" fill="#272c35" />
                <rect x="29" y="20" width="6" height="36" fill="#eab308" />
                <path d="M32 20C32 20 22 10 18 14C14 18 26 20 32 20Z" fill="#eab308" />
                <path d="M32 20C32 20 42 10 46 14C50 18 38 20 32 20Z" fill="#ca8a04" />
              </svg>
            </div>
          </div>

          {/* 2-ustun, 2-qator */}
          <div className="mc-cell">
            <span className="circle-check">✓</span>
            <p>O‘zingizni go‘yoki Dubayda turgandek qilib dizayn qilish</p>
          </div>

          {/* 3-ustun, 2-qator (Narx va Tugma) */}
          <div className="mc-cta-cell">
            <div className="mc-price-row">
              <span className="mc-free">BEPUL</span>
              <span className="mc-old">300.000 SO'M</span>
            </div>
            <button className="mc-btn">ISHTIROK ETISH</button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MasterClass;