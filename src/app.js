const dotenv = require("dotenv");
dotenv.config({path:"../.env"});




const express = require('express');


const app = express();

const cookieParser = require("cookie-parser");

app.use(cookieParser());
const connectDB = require("./config/db");
connectDB(); 
const authRoutes = require("./routes/authroutes");
const itemRoutes = require('./routes/itemroutes');
const testRoutes = require("./routes/test");

app.listen(3000, () => {
  console.log("Server running on port 3000");
});


app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/auth",testRoutes);
app.use('/api/item',itemRoutes);

app.get('/',(req,res) => {
    res.send("Welcome to home page");
})

