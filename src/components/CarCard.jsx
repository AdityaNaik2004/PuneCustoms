
import { Link } from "react-router-dom";

export default function CarCard({
  car,
  currency = "INR",
  exchangeRate = 90
}) {
  const displayPrice =
    currency === "INR"
      ? car.price * exchangeRate
      : car.price;

  const formattedPrice = new Intl.NumberFormat(
    currency === "INR" ? "en-IN" : "en-US",
    {
      style: "currency",
      currency,
      maximumFractionDigits: 0
    }
  ).format(displayPrice);

  return (
    <div className="car-card">
      <img
        src={car.image}
        alt={`${car.year} ${car.make} ${car.model}`}
        className="car-image"
      />

      <div className="car-info">
        {car.featured && (
          <span className="featured-badge">Featured</span>
        )}

        <h3>{car.year} {car.make} {car.model}</h3>

        <p>
          {car.mileage.toLocaleString("en-IN")} km
          {" · "}
          {car.fuel}
          {" · "}
          {car.transmission}
        </p>

        <h2 className="car-price">{formattedPrice}</h2>

        <Link
          to={`/car/${car.id}`}
          className="btn btn-primary view-details-btn"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
