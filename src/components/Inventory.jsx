
import { useMemo, useState } from "react";
import cars from "../data/cars.js";
import CarCard from "./CarCard.jsx";

const USD_TO_INR = 90;

export default function Inventory() {
  const [search, setSearch] = useState("");
  const [make, setMake] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [year, setYear] = useState("");
  const [fuel, setFuel] = useState("");
  const [transmission, setTransmission] = useState("");
  const [sort, setSort] = useState("default");
  const [currency, setCurrency] = useState("INR");

  // Car comparison selection
  const [compareIds, setCompareIds] = useState([]);

  const makes = useMemo(
    () => [...new Set(cars.map(car => car.make))].sort(),
    []
  );

  const years = useMemo(
    () => [...new Set(cars.map(car => car.year))].sort((a, b) => b - a),
    []
  );

  const fuels = useMemo(
    () => [...new Set(cars.map(car => car.fuel))].sort(),
    []
  );

  const transmissions = useMemo(
    () => [...new Set(cars.map(car => car.transmission))].sort(),
    []
  );

  const convertPrice = price =>
    currency === "INR" ? price * USD_TO_INR : price;

  const formatPrice = price =>
    new Intl.NumberFormat(
      currency === "INR" ? "en-IN" : "en-US",
      {
        style: "currency",
        currency,
        maximumFractionDigits: 0
      }
    ).format(convertPrice(price));

  // Add or remove cars from comparison
  const toggleCompare = id => {
    setCompareIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      }

      if (prev.length >= 3) {
        alert("You can compare a maximum of 3 cars.");
        return prev;
      }

      return [...prev, id];
    });
  };

  const selectedCars = cars.filter(car =>
    compareIds.includes(car.id)
  );

  const clearComparison = () => setCompareIds([]);

  // Filters and sorting
  const visibleCars = useMemo(() => {
    let results = [...cars];

    if (search.trim()) {
      const query = search.toLowerCase().trim();

      results = results.filter(car =>
        `${car.make} ${car.model} ${car.year}`
          .toLowerCase()
          .includes(query)
      );
    }

    if (make) {
      results = results.filter(car => car.make === make);
    }

    if (minPrice !== "") {
      results = results.filter(
        car => convertPrice(car.price) >= Number(minPrice)
      );
    }

    if (maxPrice !== "") {
      results = results.filter(
        car => convertPrice(car.price) <= Number(maxPrice)
      );
    }

    if (year) {
      results = results.filter(
        car => car.year === Number(year)
      );
    }

    if (fuel) {
      results = results.filter(car => car.fuel === fuel);
    }

    if (transmission) {
      results = results.filter(
        car => car.transmission === transmission
      );
    }

    switch (sort) {
      case "low":
        results.sort((a, b) => a.price - b.price);
        break;
      case "high":
        results.sort((a, b) => b.price - a.price);
        break;
      case "year":
        results.sort((a, b) => b.year - a.year);
        break;
      default:
        results.sort(
          (a, b) => Number(b.featured) - Number(a.featured)
        );
    }

    return results;
  }, [
    search,
    make,
    minPrice,
    maxPrice,
    year,
    fuel,
    transmission,
    sort,
    currency
  ]);

  const clearFilters = () => {
    setSearch("");
    setMake("");
    setMinPrice("");
    setMaxPrice("");
    setYear("");
    setFuel("");
    setTransmission("");
    setSort("default");
  };

  const priceOptions =
    currency === "INR"
      ? [
          { value: "1000000", label: "₹10 Lakh" },
          { value: "1500000", label: "₹15 Lakh" },
          { value: "2000000", label: "₹20 Lakh" },
          { value: "2500000", label: "₹25 Lakh" },
          { value: "3000000", label: "₹30 Lakh" },
          { value: "3500000", label: "₹35 Lakh" }
        ]
      : [
          { value: "10000", label: "$10,000" },
          { value: "15000", label: "$15,000" },
          { value: "20000", label: "$20,000" },
          { value: "25000", label: "$25,000" },
          { value: "30000", label: "$30,000" },
          { value: "35000", label: "$35,000" }
        ];

  return (
    <section id="inventory" className="section">
      <div className="container">

        <h2 className="section-title">
          Explore Our Inventory
        </h2>

        <p className="section-subtitle">
          Find your perfect vehicle with our advanced search.
        </p>

        {/* Currency */}
        <div className="currency-bar">
          <span>Display prices in:</span>

          <button
            type="button"
            className="currency-toggle"
            onClick={() => {
              setCurrency(prev =>
                prev === "INR" ? "USD" : "INR"
              );
              setMinPrice("");
              setMaxPrice("");
            }}
          >
            {currency === "INR"
              ? "₹ INR ⇄ $ USD"
              : "$ USD ⇄ ₹ INR"}
          </button>
        </div>

        {/* Search */}
        <div className="inventory-search">
          <input
            type="search"
            placeholder="Search car brand, model or year..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Search cars"
          />
        </div>

        {/* Filters */}
        <div className="advanced-filters">

          <select value={make} onChange={e => setMake(e.target.value)}>
            <option value="">All Brands</option>
            {makes.map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select value={year} onChange={e => setYear(e.target.value)}>
            <option value="">All Years</option>
            {years.map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select value={fuel} onChange={e => setFuel(e.target.value)}>
            <option value="">All Fuel Types</option>
            {fuels.map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select
            value={transmission}
            onChange={e => setTransmission(e.target.value)}
          >
            <option value="">All Transmissions</option>
            {transmissions.map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select
            value={minPrice}
            onChange={e => setMinPrice(e.target.value)}
          >
            <option value="">Minimum Price</option>
            {priceOptions.map(item => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <select
            value={maxPrice}
            onChange={e => setMaxPrice(e.target.value)}
          >
            <option value="">Maximum Price</option>
            {priceOptions.map(item => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="default">Sort: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="year">Newest First</option>
          </select>

        </div>

        {/* Results */}
        <div className="inventory-results">
          <p>
            Showing <strong>{visibleCars.length}</strong> of{" "}
            <strong>{cars.length}</strong> vehicles
          </p>

          <button
            type="button"
            className="clear-filters-btn"
            onClick={clearFilters}
          >
            Clear All Filters
          </button>
        </div>

        {/* Car cards and comparison selection */}
        <div className="car-grid">
          {visibleCars.length > 0 ? (
            visibleCars.map(car => (
              <div className="compare-car-wrapper" key={car.id}>
                <CarCard
                  car={car}
                  currency={currency}
                  exchangeRate={USD_TO_INR}
                />

                <button
                  type="button"
                  className={`compare-select-btn ${
                    compareIds.includes(car.id) ? "selected" : ""
                  }`}
                  onClick={() => toggleCompare(car.id)}
                >
                  {compareIds.includes(car.id)
                    ? "✓ Added to Compare"
                    : "+ Add to Compare"}
                </button>
              </div>
            ))
          ) : (
            <div className="no-results">
              <h3>No vehicles found</h3>
              <p>Try changing your search or filters.</p>
              <button
                type="button"
                className="clear-filters-btn"
                onClick={clearFilters}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Comparison table */}
        <div className="comparison-section" id="car-comparison">

          <div className="comparison-heading">
            <div>
              <h2>Compare Vehicles</h2>
              <p>
                Select up to 3 cars to compare their specifications.
              </p>
            </div>

            <span className="compare-count">
              {selectedCars.length}/3 Selected
            </span>
          </div>

          {selectedCars.length === 0 ? (
            <div className="comparison-empty">
              <h3>No cars selected yet</h3>
              <p>
                Click "Add to Compare" on the vehicles you want to compare.
              </p>
            </div>
          ) : (
            <>
              <div className="comparison-table-wrapper">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Specifications</th>

                      {selectedCars.map(car => (
                        <th key={car.id}>
                          {car.make} {car.model}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>Year</td>
                      {selectedCars.map(car => (
                        <td key={car.id}>{car.year}</td>
                      ))}
                    </tr>

                    <tr>
                      <td>Price</td>
                      {selectedCars.map(car => (
                        <td key={car.id}>
                          {formatPrice(car.price)}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td>Mileage</td>
                      {selectedCars.map(car => (
                        <td key={car.id}>
                          {car.mileage.toLocaleString("en-IN")} km
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td>Fuel Type</td>
                      {selectedCars.map(car => (
                        <td key={car.id}>{car.fuel}</td>
                      ))}
                    </tr>

                    <tr>
                      <td>Transmission</td>
                      {selectedCars.map(car => (
                        <td key={car.id}>{car.transmission}</td>
                      ))}
                    </tr>

                    <tr>
                      <td>Featured</td>
                      {selectedCars.map(car => (
                        <td key={car.id}>
                          {car.featured ? "Yes" : "No"}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td>Details</td>
                      {selectedCars.map(car => (
                        <td key={car.id}>
                          <a
                            href={`/car/${car.id}`}
                            className="compare-details-link"
                          >
                            View Details
                          </a>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              <button
                type="button"
                className="clear-comparison-btn"
                onClick={clearComparison}
              >
                Clear Comparison
              </button>
            </>
          )}

        </div>

      </div>
    </section>
  );
}
