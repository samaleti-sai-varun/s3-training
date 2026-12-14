import laptop from "../assets/laptop.webp";
import phone from "../assets/smartphone.jpg";
import watch from "../assets/smart watch.webp";
import headphone from "../assets/headphones.jpg";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    category: "Electronics",
    description: "High-performance laptop for work and gaming.",
    image: laptop
  },
  {
    id: 2,
    name: "Smartphone",
    price: 30000,
    category: "Electronics",
    description: "Latest Android smartphone.",
    image: phone
  },
  {
    id: 3,
    name: "Headphones",
    price: 5000,
    category: "Accessories",
    description: "Noise-cancelling wireless headphones.",
    image: headphone
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 12000,
    category: "Wearable",
    description: "Track fitness and notifications.",
    image: watch
  }
];

export default products;