require("dotenv").config();
const connectDB = require("./config/db");
const Category = require("./models/Category");
const Template = require("./models/Template");
const { categories, templates } = require("./data/sampleData");

const seed = async () => {
  await connectDB();
  await Category.deleteMany({});
  await Template.deleteMany({});
  await Category.insertMany(categories);
  await Template.insertMany(templates);
  // eslint-disable-next-line no-console
  console.log("Seed data inserted");
  process.exit(0);
};

seed().catch((error) => {
  // eslint-disable-next-line no-console
  console.error(error);
  process.exit(1);
});
