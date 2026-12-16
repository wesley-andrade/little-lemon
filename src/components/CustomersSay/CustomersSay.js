import testimonials from "./testimonialsData";
import "./CustomersSay.css";

function TestimonialCard({ name, photo, text }) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-card__author">
        <img className="testimonial-card__photo" src={photo} alt="" />
        <h3 className="testimonial-card__name">{name}</h3>
      </div>
      <p
        className="testimonial-card__stars"
        role="img"
        aria-label="5 out of 5 stars"
      >
        ★★★★★
      </p>
      <p>{text}</p>
    </article>
  );
}

function CustomersSay() {
  return (
    <section className="testimonials" aria-labelledby="testimonials-title">
      <h2 id="testimonials-title" className="testimonials__title">
        What do our customers think?
      </h2>
      <div className="testimonials__list">
        {testimonials.map((item) => (
          <TestimonialCard key={item.name} {...item} />
        ))}
      </div>
    </section>
  );
}

export default CustomersSay;
