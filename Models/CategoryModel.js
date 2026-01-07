const mongoose = require("mongoose");
const CategorySchema = require("../Schemas/CategorySchema");

const CategoryModel = new mongoose.model("category", CategorySchema);

module.exports = {CategoryModel};