
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials({ testimonials }) {
  const [current, setCurrent] = useState(0);
  const item = testimonials[current];

  const previous = () => {
    setCurrent((current - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setCurrent((current + 1) % testimonials.length);
  };

  return (
    <div className="testimonial-card">
      <Quote className="quote-icon" />

      <p className="testimonial-quote">"{item.quote}"</p>

      <div className="testimonial-person">
        <div className="avatar">{item.initials}</div>
        <div>
          <h4>{item.name}</h4>
          <span>{item.role}</span>
        </div>
      </div>

      <div className="testimonial-controls">
        <button onClick={previous} aria-label="Previous testimonial">
          <ChevronLeft />
        </button>
        <span>{current + 1} / {testimonials.length}</span>
        <button onClick={next} aria-label="Next testimonial">
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
