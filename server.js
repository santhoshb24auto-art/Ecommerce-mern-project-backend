const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://localhost:27017/DB")
.then(()=>{
    console.log("Connected to MongDB");
})
.catch((err)=>{
    console.error("Error connecting to MongoDB");
});

const userSchema = new mongoose.Schema({
    name:String,
    price:Number,
    description:String,
    image:String,
    category:String
});
const User =mongoose.model("User",userSchema);

app.get("/getproducts", async(req,res)=>{
    const users = await User.find();
    res.send(users);
});

app.get("/getproducts/:id", async (req,res)=>{
    const {id} = req.params;
    const users = await User.findById(id);
    if(!user){
        return res.status(404).send("User not found");
    }
    res.send(user);
});

app.delete("/delete/:id", async (req,res)=>{
    const {id} = req.params;
    const users = await User.findByIdAndDelete(id);
    if(!user){
        return res.status(404).send("User not found");
    }
    res.send(user);
});

app.post("/products", async(req,res)=>{
    const {name,price,description,image,category} = req.body;
    if(!name || !price || !description || !image || !category ) {
        return res.status(400).send("Please provide all fields");
    }
    const newUser = new User({name, price, description, image ,category});
    await newUser.save();
    res.send(newUser);
});

app.post("/user",(req,res)=>{
    res.send(req.body);
})

app.get("/",(req,res)=>{
    res.send("Hello");
});

app.listen(3000, ()=>{
    console.log("Server is listening");
});



// MongODB 
// Username: nivi_db_user
// Password: enpurple23

// Connecting with MongoDB Driver
// SRV Connection String
// mongodb+srv://nivi_db_user:<db_password>@cluster0.pzxizk8.mongodb.net/?appName=Cluster0

/*const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());
mongoose.connect("mongodb://localhost:27017/DB")
.then(()=>{
    console.log("Connected to MongoDB");
}).catch((err)=>{
    console.error("Error connecting to MongoDB",err);
});
const userSchema=new mongoose.Schema({
    name:String,
    price:Number,
    description:String,
    image:String
});
const User=mongoose.model("User",userSchema);
app.get("/",(req,res)=>{
    res.send("Hello");
});
app.post("/user",(req,res)=>{
    res.send(req.body);
});
app.get("/getproduct/:id",async(req,res)=>{
    const{id}=req.params;
    const user=await User.find
})
app.delete("/delete/:id",async(req,res)=>{
    const {id}=req.params;
    const user = await User.findByIdAndDelete(id);
    if(!user){
        return res.status(404).send("User ")
    }
})
app.listen(3000,()=>{
    console.log("Server is listening");
});*/