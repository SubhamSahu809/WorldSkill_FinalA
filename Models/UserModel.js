const mongoose = require("mongoose");
const UserSchema = require("../Schemas/UserSchema");
// const bcrypt = require("bcryptjs");

// UserSchema.pre("save", async function () {
//   this.password = await bcrypt.hash(this.password, 12);
// });

// module.exports = mongoose.model("user", UserSchema);

// const {model} = require("mongoose");
// const OrdersSchema = require("../Schemas/OrdersSchema");

const UserModel = new mongoose.model("users", UserSchema);

module.exports = {UserModel};
