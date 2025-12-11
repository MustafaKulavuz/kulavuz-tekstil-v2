const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Product = require("./models/Product");
const Order = require("./models/Order");

const app = express();
app.use(cors());
app.use(express.json());

// Veritabanı Bağlantısı
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Kulavuz Tekstil Veritabanı Hazır!"))
  .catch((err) => console.error("❌ Veritabanı Hatası:", err));

// --- API YOLLARI ---

// 1. Vitrin (Ürünleri Getir)
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Hata oluştu" });
  }
});

// 2. Depo (Ürün Ekle)
app.post("/api/products", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ error: "Eklenemedi" });
  }
});

// 3. Kasa (Sipariş Al)
app.post("/api/orders", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.status(201).json({ message: "Sipariş Alındı!" });
  } catch (err) {
    res.status(500).json({ error: "Sipariş Hatası" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Sunucu: http://localhost:${PORT}`));
