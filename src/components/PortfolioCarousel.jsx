import React from 'react';

const PortfolioCarousel = () => {
  // 1-qator rasmlari (chapga qarab uzluksiz harakatlanadi)
  const topRowImages = [
    "https://master-klass.vercel.app/c-1.jpg",
    "https://master-klass.vercel.app/c-2.jpg",
    "https://master-klass.vercel.app/c-3.jpg",
    "https://master-klass.vercel.app/c-4.jpg",
    "https://master-klass.vercel.app/c-5.jpg",
  ];

  // 2-qator rasmlari (o'ngga qarab uzluksiz harakatlanadi)
  const bottomRowImages = [
    "https://master-klass.vercel.app/c-6.jpg",
    "https://master-klass.vercel.app/c-7.jpg",
    "https://master-klass.vercel.app/c-8.jpg",
    "https://master-klass.vercel.app/c-9.jpg",
    "https://master-klass.vercel.app/c-10.jpg",
  ];

  return (
    <section className="portfolio-section">
      {/* Yuqori chiziq va aylana ikonka */}
      <div className="portfolio-header">
        <div className="portfolio-indicator">
            <img width={30} src="https://master-klass.vercel.app/palette.png" alt="" />
        </div>
        <h2 className="portfolio-title">Bajarilgan loyihalardan misollar:</h2>
      </div>

      {/* 2 qatorli cheksiz karusel */}
      <div className="marquee-wrapper">
        {/* 1-qator */}
        <div className="marquee-track scroll-left">
          {[...topRowImages, ...topRowImages].map((src, index) => (
            <div className="marquee-item" key={`top-${index}`}>
              <img src={src} alt={`Loyiha ${index + 1}`} />
            </div>
          ))}
        </div>

        {/* 2-qator */}
        <div className="marquee-track scroll-right">
          {[...bottomRowImages, ...bottomRowImages].map((src, index) => (
            <div className="marquee-item" key={`bottom-${index}`}>
              <img src={src} alt={`Loyiha ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioCarousel;