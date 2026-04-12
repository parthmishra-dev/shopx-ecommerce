const express = require("express");
const path = require("path");

const app = express();

// --------------------
// VIEW ENGINE SETUP
// --------------------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// --------------------
// MIDDLEWARE
// --------------------
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// --------------------
// ROUTES
// --------------------
const productRoutes = require("./routes/productRoutes");
app.use("/", productRoutes);

// --------------------
// 404 HANDLER (BONUS - IMPRESSIVE)
// --------------------
app.use((req, res) => {
  res.status(404).send("<h1 style='color:white;text-align:center;margin-top:50px;'>404 - Page Not Found</h1>");
});

// --------------------
// SERVER START
// --------------------
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});