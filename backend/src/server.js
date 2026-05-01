require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const templateRoutes = require("./routes/templateRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const userRoutes = require("./routes/userRoutes");
const Category = require("./models/Category");
const Template = require("./models/Template");
const { categories, templates } = require("./data/sampleData");

const app = express();

const ensureSeedData = async () => {
  const templateCount = await Template.countDocuments();
  if (templateCount === 0) {
    await Category.deleteMany({});
    await Category.insertMany(categories);
    await Template.insertMany(templates);
    // eslint-disable-next-line no-console
    console.log("Sample templates inserted on startup");
  }
};

app.use(
  cors({
    origin: process.env.CLIENT_URL || "*"
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => res.json({ ok: true, service: "custom-greetings-api" }));
app.use("/api/auth", authRoutes);
app.use("/api/templates", templateRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 5000;

const bootstrap = async () => {
  await connectDB();
  await ensureSeedData();
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server running on port ${PORT}`);
  });
};

bootstrap().catch((error) => {
  // eslint-disable-next-line no-console
  console.error("Server startup failed:", error.message);
  process.exit(1);
});
