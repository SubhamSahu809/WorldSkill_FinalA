const {Schema} = require("mongoose");

const CategorySchema = new Schema({
    name: String,
    priority: String
});

module.exports = { CategorySchema };