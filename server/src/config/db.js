const mongoose = require("mongoose");
const Product = require("../models/Product");
const BlogPost = require("../models/BlogPost");
const Category = require("../models/Category");
const StoreSettings = require("../models/StoreSettings");
const starterCatalog = require("../seed/pofCollectionCatalog");
const starterArticles = require("../data/pofArticles");
const starterCategories = require("../seed/pofCategories.json");

async function initializeStore() {
  const catalogNames = starterCatalog.map(({ name }) => name);
  const existing = await Product.find({ name: { $in: catalogNames } }).select("name").lean();
  const names = new Set(existing.map(({ name }) => name));
  const missing = starterCatalog.filter(({ name }) => !names.has(name));
  if (missing.length) await Product.insertMany(missing, { ordered: false });
  await Category.bulkWrite(starterCategories.map((name) => ({
    updateOne: { filter: { name }, update: { $setOnInsert: { name } }, upsert: true },
  })));
  if (!(await BlogPost.exists({}))) {
    await BlogPost.insertMany(starterArticles.map((article) => ({ ...article, published: true })));
  }

  await StoreSettings.findOneAndUpdate(
    { key: "store" },
    {
      $setOnInsert: {
        deliveryFee: 0,
        shippingZones: [{
          name: "Nigeria",
          countries: ["NG"],
          fee: 0,
          deliveryEstimate: "Delivery timing and fee will be confirmed with you before dispatch.",
          methods: [{
            id: "ng-nationwide",
            name: "Nationwide delivery",
            fee: 0,
            deliveryEstimate: "Delivery timing and fee will be confirmed with you before dispatch.",
          }],
        }],
        site: {
          maintenance: false,
          blockSignIn: false,
          blockSignUp: false,
          blockCheckout: false,
          title: "We’ll be back soon",
          message: "We’re making a few improvements. Please check back shortly.",
          font: "manrope",
          theme: "editorial",
          colors: { accent: "#0b7771", header: "#fbfaf5", footer: "#183c3e", body: "#fbfaf5", card: "#ffffff", text: "#173b3b", metal: "#f07f6b" },
        },
      },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );
  console.log(`POF store ready; ${missing.length} catalogue items added.`);
}

async function connectDB() {
  if (!process.env.MONGO_URI) {
    console.error("MONGO_URI is required. Add the MongoDB connection string to server/.env.");
    return false;
  }
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected.");
    await initializeStore();
    return true;
  } catch (error) {
    console.error("MongoDB connection or store initialization failed:", error.message);
    process.exitCode = 1;
    return false;
  }
}

module.exports = connectDB;
