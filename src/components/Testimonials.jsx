const reviews = [
  { text: "The process was smooth from start to finish. The team was honest and the car was exactly as described.", name: "Rahul M." },
  { text: "I traded in my old SUV and got a fair value. The financing options were the best I found anywhere.", name: "Umesh N." },
  { text: "Excellent after-sale service. They followed up to make sure I was happy with my new car.", name: "Priya K." },
];

export default function Testimonials() {
  return (
    <section className="section alt">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        <div className="testimonial-grid">
          {reviews.map(review => (
            <blockquote key={review.name}>
              "{review.text}"
              <cite>{review.name}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
