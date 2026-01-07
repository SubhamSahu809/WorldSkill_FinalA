require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");


const {UserModel} = require('./Models/UserModel');
const {CategoryModel} =require('./Models/CategoryModel');
const app = express();

app.use(express.urlencoded({ extended: true })); 

// const authRoute = require("./Routes/AuthRoute");
// const { userVerification } = require("./Middlewares/AuthMiddleware");



app.use(bodyParser.json());

const PORT = process.env.PORT || 8080;
const url = process.env.ATLAS_DB_URL;


app.get("/", async (req, res) => {         // Endpoint to get all holdings
  res.json("connection success.");
});

// 1
app.post("/11_module_b/api/auth/register", async (req, res) => {   
  console.log(req.body.name);    // Endpoint to create a new order
  let newUser = new UserModel({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    role: req.body.role
  });


  newUser.save();

  res.send("User regitered successfully");
});

//2 - not completed
app.post("/11_module_b/api/auth/login", async (req, res) => {
  // let email = await UserModel.find({email: "subham"});
})

// 3
app.get("/11_module_b/api/auth/profile", async (req, res) => {        
  const allUsers = await UserModel.find();
  res.json(allUsers);
});

// 4
app.post("/11_module_b/api/auth/logout", async(req, res) => {
  const logout = {"success": true,
                  "message": "Logged out successfully"
                }
  res.json(logout);
});

// 5
app.get("/11_module_b/api/users", async (req, res) => {        
  const allUsers = await UserModel.find();
  res.json(allUsers);
});


// 6
app.get("/11_module_b/api/auth/Users/{id}", async (req, res) => {        
  const user = await User.findById(req.id); 
  res.json({ user });
});

// 7
app.post("/11_module_b/api/categories", async (req, res) => {       
  let newCategory = new CategoryModel({
    name: req.body.name,
    priority: req.body.priority,
  });


  newCategory.save();


  res.json({
    "success": true,
    "message": "Category created"
  });
});

// 8
app.get("/11_module_b/api/categories", async(req, res) => {
    const allCategories = await CategoryModel.find();
    res.json(allCategories);
})



app.listen(PORT, () => {
  console.log(`App Started on port ${PORT}`);
  mongoose.connect(url)
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("MongoDB connection error:", err));
});