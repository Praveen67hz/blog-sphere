const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT;

app.use(express.json());

const authroutes = require("./routes/auth");
app.use("/api/auth",authroutes);

mongoose.connect(process.env.MONGO_URI)
   .then(()=> console.log("MongoDB Connected"))
   .catch((err)=> console.log("MongoDB Connection Failed:",err));
   
app.get("/",(req,res) => {
    res.send("Backend  is working!");
});

app.listen(PORT, () =>{
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});