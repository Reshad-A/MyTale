import { useEffect, useState } from 'react';

const heroCovers = [
  {
    title: 'Animal Adventure',
    image: '/mock/covers/animal-adventure.svg',
  },
  {
    title: 'Moonlit Bedtime',
    image: '/mock/covers/moonlit-bedtime.svg',
  },
  {
    title: 'Future Dreams',
    image: '/mock/covers/future-dreams.svg',
  },
];

export function HeroBookVisual() {
  const [activeIndex, setActiveIndex] = useState(1);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % heroCovers.length);
    }, 2800);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div aria-hidden="true" className="hero-book-visual">
      <div className="hero-carousel">
        <div className="hero-carousel__track">
          {heroCovers.map((cover, index) => {
            const relativeIndex = (index - activeIndex + heroCovers.length) % heroCovers.length;
            const positionClass =
              relativeIndex === 0
                ? 'hero-carousel__card--center'
                : relativeIndex === 1
                  ? 'hero-carousel__card--right'
                  : 'hero-carousel__card--left';

            return (
              <article key={cover.title} className={`hero-carousel__card ${positionClass}`}>
                <img alt={`${cover.title} cover`} src={cover.image} />
                <span>{cover.title}</span>
              </article>
            );
          })}
        </div>
        <div className="hero-carousel__dots">
          {heroCovers.map((cover, index) => (
            <span key={cover.title} className={index === activeIndex ? 'active' : ''} />
          ))}
        </div>
      </div>
    </div>
  );
}
