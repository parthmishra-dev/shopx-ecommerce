const express = require("express");
const router = express.Router();

// Fake product data
const products = [
  {
    id: 1,
    name: "Nike Sneakers",
    price: 4999,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 6999,
    category: "electronics",
    image: "https://vsprod.vijaysales.com/media/catalog/product/2/2/227197-image1_1.jpg?optimize=medium&fit=bounds&height=500&width=500"
  },
{
  id: 3,
  name: "Wireless Headphones",
  price: 2999,
  category: "electronics",
  image: "https://shop.zebronics.com/cdn/shop/files/Zeb-Duke-pic-1.jpg?v=1710569970&width=1200"
},
  {
    id: 4,
    name: "Casual T-Shirt",
    price: 999,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    id: 5,
    name: "Laptop",
    price: 55000,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
  },
  {
    id: 6,
    name: "Backpack",
    price: 1999,
    category: "fashion",
    image: "https://icon.in/cdn/shop/files/1_3a15443f-843d-459b-80a3-dd10ce6760eb.jpg?v=1735285627"
  },
  {
    id: 7,
    name: "Sunglasses",
    price: 1499,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
  },
  {
    id: 8,
    name: "Gaming Mouse",
    price: 1299,
    category: "electronics",
    image: "https://www.mytrendyphone.eu/images/6D-4-Speed-DPI-RGB-Gaming-Mouse-G5-Black-05042021-01-p.webp"
  },
{
  id: 9,
  name: "Bluetooth Speaker",
  price: 1999,
  category: "electronics",
  image: "https://pyxis.nymag.com/v1/imgs/6fa/c30/be1a087388d0f10be130aea81ebc29df15.jpg"
},
{
  id: 10,
  name: "Running Shoes",
  price: 3499,
  category: "fashion",
  image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800"
},
{
  id: 11,
  name: "Office Chair",
  price: 8999,
  category: "furniture",
  image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
},
{
  id: 12,
  name: "Gaming Keyboard",
  price: 2599,
  category: "electronics",
  image: "https://www.pcstudio.in/wp-content/uploads/2025/01/Razer-Huntsman-Mini-60Gaming-Keyboard-1-1.webp"
},
{
  id: 13,
  name: "Smartphone",
  price: 19999,
  category: "electronics",
  image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
},
{
  id: 14,
  name: "Denim Jacket",
  price: 2999,
  category: "fashion",
  image: "https://images.unsplash.com/photo-1520975916090-3105956dac38"
},
{
  id: 15,
  name: "Table Lamp",
  price: 1499,
  category: "home",
  image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c"
},
{
  id: 16,
  name: "Fitness Band",
  price: 2499,
  category: "electronics",
  image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a"
}
];


// ✅ HOME + SEARCH (MAIN FIX)
router.get("/", (req, res) => {
  const search = req.query.search?.toLowerCase() || "";

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search)
  );

  res.render("home", { products: filteredProducts });
});


// ✅ PRODUCTS PAGE
router.get("/products", (req, res) => {
  res.render("products", { products });
});


// ✅ LOGIN PAGE
router.get("/login", (req, res) => {
  res.render("login");
});


// ✅ SINGLE PRODUCT PAGE
router.get("/product/:id", (req, res) => {
  const product = products.find(p => p.id == req.params.id);

  if (!product) {
    return res.send("Product not found");
  }

  res.render("product", { product });
});


// ✅ CART PAGE
router.get("/cart", (req, res) => {
  res.render("cart");
});


module.exports = router;