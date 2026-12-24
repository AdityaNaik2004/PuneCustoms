
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import cars from "../data/cars.js";

export default function CarDetails() {
  const { id } = useParams();

  const car = cars.find((item) => String(item.id) === id);

  const [selectedImage, setSelectedImage] = useState(0);

  if (!car) {
    return (
      <section className="section">
        <div className="container">
          <h2>Car not found</h2>
          <Link to="/#inventory" className="btn btn-primary">
            Back to Inventory
          </Link>
        </div>
      </section>
    );
  }

  // Use all gallery images, or the original image as fallback.
  const galleryImages =
    car.images && car.images.length > 0
      ? car.images
      : [car.image];

  const showPreviousImage = () => {
    setSelectedImage((current) =>
      current === 0 ? galleryImages.length - 1 : current - 1
    );
  };

  const showNextImage = () => {
    setSelectedImage((current) =>
      current === galleryImages.length - 1 ? 0 : current + 1
    );
  };

  const price = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(car.price * 90);

  return (
    <section className="car-details-page">
      <div className="container">
        <Link to="/#inventory" className="back-link">
          ← Back to Inventory
        </Link>

        <div className="car-details-layout">

          {/* Car Image Gallery */}
          <div className="car-gallery">

            <div className="car-details-image">
              <img
                src={galleryImages[selectedImage]}
                alt={`${car.year} ${car.make} ${car.model} - Image ${selectedImage + 1}`}
              />

              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    className="gallery-arrow gallery-prev"
                    onClick={showPreviousImage}
                    aria-label="Previous image"
                  >
                    ❮
                  </button>

                  <button
                    type="button"
                    className="gallery-arrow gallery-next"
                    onClick={showNextImage}
                    aria-label="Next image"
                  >
                    ❯
                  </button>
                </>
              )}
            </div>

            <div className="gallery-thumbnails">
              {galleryImages.map((image, index) => (
                <button
                  type="button"
                  key={index}
                  className={`gallery-thumbnail ${
                    selectedImage === index ? "active" : ""
                  }`}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`View car image ${index + 1}`}
                  aria-pressed={selectedImage === index}
                >
                  <img
                    src={image}
                    alt={`${car.make} ${car.model} thumbnail ${index + 1}`}
                  />
                </button>
              ))}
            </div>

            <p className="gallery-counter">
              Image {selectedImage + 1} of {galleryImages.length}
            </p>

          </div>

          {/* Existing Car Information */}
          <div className="car-details-info">

            {car.featured && (
              <span className="featured-badge">
                Featured Vehicle
              </span>
            )}

            <h1>
              {car.year} {car.make} {car.model}
            </h1>

            <h2 className="details-price">{price}</h2>

            <p className="details-description">
              Explore this {car.year} {car.make} {car.model}.
              Contact Pune Customs to know more and schedule a visit.
            </p>

            <h3>Vehicle Specifications</h3>

            <div className="specifications-grid">
              <div>
                <span>Year</span>
                <strong>{car.year}</strong>
              </div>

              <div>
                <span>Make</span>
                <strong>{car.make}</strong>
              </div>

              <div>
                <span>Model</span>
                <strong>{car.model}</strong>
              </div>

              <div>
                <span>Mileage</span>
                <strong>
                  {car.mileage?.toLocaleString("en-IN")} km
                </strong>
              </div>

              <div>
                <span>Fuel Type</span>
                <strong>{car.fuel}</strong>
              </div>

              <div>
                <span>Transmission</span>
                <strong>{car.transmission}</strong>
              </div>
            </div>

            <a
              href={`https://wa.me/9834475431?text=${encodeURIComponent(
                `Hello Pune Customs, I am interested in the ${car.year} ${car.make} ${car.model}. Please share more details.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary details-enquire"
            >
              Enquire About This Car
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}
