
import toyota from "../assets/cars/toyota.jpg";
import toyota2 from "../assets/cars/toyota-2.jpg";
import toyota3 from "../assets/cars/toyota-3.jpg";

import honda from "../assets/cars/honda.jpg";
import honda2 from "../assets/cars/honda-2.jpg";
import honda3 from "../assets/cars/honda-3.jpg";

import bmw from "../assets/cars/bmw.jpg";
import bmw2 from "../assets/cars/bmw-2.jpg";
import bmw3 from "../assets/cars/bmw-3.jpg";

import mustang from "../assets/cars/mustang.jpg";
import ford2 from "../assets/cars/ford-2.jpg";
import ford3 from "../assets/cars/ford-3.jpg";

import tesla from "../assets/cars/tesla.jpg";
import tesla2 from "../assets/cars/tesla-2.jpg";
import tesla3 from "../assets/cars/tesla-3.jpg";

import volkswagen from "../assets/cars/volkswagen.jpg";
import volkswagen2 from "../assets/cars/volkswagen-2.jpg";

const cars = [
  {
    id: 1,
    make: "Toyota",
    model: "Camry SE",
    year: 2021,
    price: 24900,
    mileage: 32000,
    fuel: "Petrol",
    transmission: "Automatic",
    featured: true,
    image: toyota,
    images: [toyota, toyota2, toyota3]
  },
  {
    id: 2,
    make: "Honda",
    model: "CR-V EX",
    year: 2020,
    price: 27500,
    mileage: 41000,
    fuel: "Petrol",
    transmission: "Automatic",
    featured: true,
    image: honda,
    images: [honda, honda2, honda3]
  },
  {
    id: 3,
    make: "BMW",
    model: "3 Series 330i",
    year: 2019,
    price: 33800,
    mileage: 46000,
    fuel: "Petrol",
    transmission: "Automatic",
    featured: false,
    image: bmw,
    images: [bmw, bmw2, bmw3]
  },
  {
    id: 4,
    make: "Ford",
    model: "Mustang GT",
    year: 2018,
    price: 29900,
    mileage: 38500,
    fuel: "Petrol",
    transmission: "Manual",
    featured: false,
    image: mustang,
    images: [mustang, ford2, ford3]
  },
  {
    id: 5,
    make: "Tesla",
    model: "Model 3 Long Range",
    year: 2021,
    price: 36900,
    mileage: 28000,
    fuel: "Electric",
    transmission: "Automatic",
    featured: true,
    image: tesla,
    images: [tesla, tesla2, tesla3]
  },
  {
    id: 6,
    make: "Volkswagen",
    model: "Golf GTI",
    year: 2017,
    price: 18500,
    mileage: 62000,
    fuel: "Petrol",
    transmission: "Manual",
    featured: false,
    image: volkswagen,
    images: [volkswagen, volkswagen2]
  }
];

export default cars;
