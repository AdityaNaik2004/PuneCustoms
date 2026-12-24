export default function About() {
  const stats = [
    { value: "5,000+", label: "Cars Sold" },
    { value: "4.9/5", label: "Customer Rating" },
    { value: "15+", label: "Years in Business" },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Us</h2>
        <p className="about-text">
          Founded in 2010, Your Motors is a family-owned dealership committed to honest pricing and
          transparent history reports. Every vehicle we sell comes with a full vehicle history report
          so you know exactly what you are buying.
        </p>
        <div className="stats">
          {stats.map(stat => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
