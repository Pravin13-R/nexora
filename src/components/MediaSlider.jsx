
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function MediaSlider({ slides }) {
  const [current, setCurrent] = useState(0);

  const previous = () => {
    setCurrent((current - 1 + slides.length) % slides.length);
  };

  const next = () => {
    setCurrent((current + 1) % slides.length);
  };

  const slide = slides[current];

  return (
    <div className="slider">
      <img src={slide.image} alt={slide.title} />

      <div className="slider-overlay">
        <span>OUR SHOWCASE</span>
        <h3>{slide.title}</h3>
        <p>{slide.description}</p>

        <div className="slider-controls">
          <button onClick={previous} aria-label="Previous slide">
            <ChevronLeft />
          </button>
          <span>{current + 1} / {slides.length}</span>
          <button onClick={next} aria-label="Next slide">
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
}
