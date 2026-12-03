import React from 'react';

const About = () => {
  return (
    <section className="about-section">
      <div className="container about-container">
        {/* Yuqori chiziq va hujjat ikonkasi */}
        <div className="about-header">
          <div className="section-indicator">
            <svg width="15" height="17" viewBox="0 0 16 18" fill="none" stroke="#ffffff" strokeWidth="1.5">
              <path d="M2 2H11L14 5V16H2V2Z" />
              <line x1="5" y1="7" x2="11" y2="7" />
              <line x1="5" y1="10" x2="11" y2="10" />
              <line x1="5" y1="13" x2="8" y2="13" />
            </svg>
            <span className="ind-line"></span>
            <span className="ind-dot"></span>
            <span className="ind-dash"></span>
          </div>

          <h2 className="about-title">
            <span className="title-name">ISMOIL MAHMUDJONOV</span>
            <span className="title-main">HAQIDA</span>
          </h2>
        </div>

        {/* 3 ta oq kartochka */}
        <div className="about-cards">
          {/* 1-kartochka */}
          <div className="about-card">
            <div className="card-badge">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.8">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                <path d="M12 14.5c-1.5-1.2-2.5-2.1-2.5-3.2a1.4 1.4 0 0 1 2.5-.8 1.4 1.4 0 0 1 2.5.8c0 1.1-1 2-2.5 3.2z" fill="#ef4444" stroke="none"/>
              </svg>
            </div>
            <p className="card-text">
              Grafik dizayn sohasida 120 dan oshiq muvaffaqiyatli loyihalar.
            </p>
          </div>

          {/* 2-kartochka */}
          <div className="about-card">
            <div className="card-badge">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 17 9 11 13 15 21 7"></polyline>
                <polyline points="3 12 9 6 13 10 18 5"></polyline>
              </svg>
            </div>
            <p className="card-text">
              Grafik dizayn sohasida 4 yillik tajriba
            </p>
          </div>

          {/* 3-kartochka */}
          <div className="about-card">
            <div className="card-badge">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                <line x1="12" y1="21" x2="21" y2="21"></line>
              </svg>
            </div>
            <p className="card-text">
              10 dan ortiq Logolar muallifi
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;