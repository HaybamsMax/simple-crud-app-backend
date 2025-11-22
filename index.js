//to call or intialize express
const express = require("express");
const Product = require("./models/product.model.js");
const productRoute = require("./routes/product.route.js");
//mongoose
const mongoose = require("mongoose");

const app = express();
//middleware to allow json work on insomnia
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routes
app.use("/api/products", productRoute);

//showing reponse on the web page localhost:3000
app.get("/", (req, res) => {
  res.send("Hello form Node API");
});

//Not needed have been added inside the product controller

/*To get all the product
app.get('/api/products', async (req, res) => {

    try {
        const products = await Product.find({});
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

//getiing a specific product depending on it ID

app.get('/api/products/:id', async (req, res) => {

    try {
        const { id } = req.params;
        const product = await Product.findById(id);
        res.status(200).json(product);

    } catch (error) {
        res.status(500).json({message: error.message});

    }
});
//To create a new product
app.post('/api/products', async (req, res) => {
    try {
       const products =  await Product.create(req.body);
       res.status(200).json(products);

    } catch (error) {
        res.status(500).json({message: error.message});
    }
    
});

//Update a product put or patch is use to update

app.put('/api/products/:id', async (req, res) => {

    try {
        const {id} = req.params;

        const product = await Product.findByIdAndUpdate(id, req.body);

        if(!product) {
            return res.status(404).json({message: "Product not found"});
        }

        const updatedProduct = await Product.findById(id);
        res.status(200).json(updatedProduct);

    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

//delete a product 

app.delete('/api/products/:id', async (req, res) => {

    try {
        const {id} = req.params;

       const product = await Product.findByIdAndDelete(id);

       if(!product) {
        return res.status(404).json({message: "Product not found"});
        }  
       res.status(200).json({message: "Product deleted successfully"});

    } catch (error) {
        res.status(200).json({message: error.message});
    }
});
*/

//using the model in product to create products

//connencting mongoose to mongoDB
mongoose
  .connect(
    "mongodb+srv://Admin:Haybams%4022@backenddb.f3ydktw.mongodb.net/Node-API?retryWrites=true&w=majority&appName=BackendDB"
  )
  .then(() => {
    console.log("Connected to database");
    //running the express
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch(() => {
    console.log("Connection failed");
  });
