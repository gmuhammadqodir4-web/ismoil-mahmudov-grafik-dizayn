import React from 'react';

const Hero = () => {
  return (
    <main className="hero-section">
      {/* Yuqori asosiy qism */}
      <div className="hero-top">
        <div className="container hero-container">
          
          <div className="hero-left">
            <div className="hero-meta">
              <span className="date-badge">20-21-22-iyun</span>
              <span className="time-info">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                20:00
              </span>
              <span className="online-badge">ONLINE</span>
            </div>

            <h1 className="hero-title">Grafik Dizayn</h1>
            <p className="hero-subtitle">SOHASIGA KIRISH</p>

            <div className="author-box">
              <span className="lightning-icon">⚡</span>
              <div className="author-text">
                <p>Ismoil Mahmudjonovdan</p>
                <strong>Bepul Master-Klass</strong>
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="speaker-wrapper">
              <div className="ring ring-outer"></div>
              <div className="ring ring-inner"></div>
              
              <div className="speaker-circle">
                <img 
                  src="https://www.marvel-exhibition.com/_astro/marvel_exhibition_keyart.DnBARycZ_ZxAaBs.jpg" 
                  alt="Ismoil Mahmudjonov" 
                  className="speaker-img"
                />
              </div>

              <div className="float-badge badge-ai">Ai</div>
              <div className="float-badge badge-ps">Ps</div>
              <div className="float-badge badge-pen">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#0b0d13">
                  <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
                  <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
                  <path d="M2 2l7.586 7.586"></path>
                  <circle cx="11" cy="11" r="2"></circle>
                </svg>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Pastki qism: Aynan rasmdagidek dumaloq strelkali ikonkalar */}
      <div className="hero-bottom">
        <div className="container bottom-flex">
          <div className="benefits-box">
            <h3 className="benefits-title">3 kunlik Master-Klassda siz:</h3>
            <ul className="benefits-list">
              <li>
                <span className="round-arrow-icon">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </span>
                Grafik dizayn qanday sohaligini tushunib olasiz;
              </li>
              <li>
                <span className="round-arrow-icon">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </span>
                Fotoshopda ilk ishlaringizni qila olasiz;
              </li>
              <li>
                <span className="round-arrow-icon">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </span>
                Grafik dizayn orqali daromad qilish yo‘llarini o‘rganib olasiz.
              </li>
            </ul>
          </div>

          <div className="cta-box">
            <div className="price-tag">
              <span className="price-free">BEPUL</span>
              <span className="price-old">300.000 SO'M</span>
            </div>
            <button className="cta-button">ISHTIROK ETISH</button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Hero;