const express = require("express");
const cors = require("cors");

const app = express();

// Enable CORS
app.use(cors());

// Route
app.get("/products", (req, res) => {
    res.json([
        { id: 1, name: "iPhone 13", price: 69999, category: "Electronics", description: "Apple smartphone", image: "https://via.placeholder.com/150?text=iPhone" },
    { id: 2, name: "Samsung S21", price: 59999, category: "Electronics", description: "Samsung phone", image: "https://via.placeholder.com/150?text=Samsung" },
    { id: 3, name: "Dell Laptop", price: 55000, category: "Electronics", description: "Laptop for work", image: "https://via.placeholder.com/150?text=Laptop" },
    { id: 4, name: "HP Laptop", price: 62000, category: "Electronics", description: "High performance laptop", image: "https://via.placeholder.com/150?text=HP" },
    { id: 5, name: "Sony Headphones", price: 2999, category: "Electronics", description: "Noise cancelling", image: "https://via.placeholder.com/150?text=Headphones" },

    { id: 6, name: "Nike Shoes", price: 4999, category: "Fashion", description: "Running shoes", image: "https://via.placeholder.com/150?text=Nike" },
    { id: 7, name: "Adidas T-Shirt", price: 999, category: "Fashion", description: "Cotton t-shirt", image: "https://via.placeholder.com/150?text=Tshirt" },
    { id: 8, name: "Levi's Jeans", price: 2499, category: "Fashion", description: "Denim jeans", image: "https://via.placeholder.com/150?text=Jeans" },
    { id: 9, name: "Puma Jacket", price: 3999, category: "Fashion", description: "Winter jacket", image: "https://via.placeholder.com/150?text=Jacket" },
    { id: 10, name: "Sunglasses", price: 1999, category: "Fashion", description: "Stylish glasses", image: "https://via.placeholder.com/150?text=Glasses" },

    { id: 11, name: "Chair", price: 1500, category: "Furniture", description: "Wooden chair", image: "https://via.placeholder.com/150?text=Chair" },
    { id: 12, name: "Table", price: 3500, category: "Furniture", description: "Office table", image: "https://via.placeholder.com/150?text=Table" },
    { id: 13, name: "Sofa", price: 15000, category: "Furniture", description: "Luxury sofa", image: "https://via.placeholder.com/150?text=Sofa" },
    { id: 14, name: "Bed", price: 12000, category: "Furniture", description: "Queen bed", image: "https://via.placeholder.com/150?text=Bed" },
    { id: 15, name: "Bookshelf", price: 2500, category: "Furniture", description: "Wood shelf", image: "https://via.placeholder.com/150?text=Bookshelf" },

    { id: 16, name: "Pan", price: 799, category: "Kitchen", description: "Frying pan", image: "https://via.placeholder.com/150?text=Pan" },
    { id: 17, name: "Mixer", price: 2499, category: "Kitchen", description: "Mixer grinder", image: "https://via.placeholder.com/150?text=Mixer" },
    { id: 18, name: "Microwave", price: 7999, category: "Kitchen", description: "Microwave oven", image: "https://via.placeholder.com/150?text=Microwave" },
    { id: 19, name: "Kettle", price: 999, category: "Kitchen", description: "Electric kettle", image: "https://via.placeholder.com/150?text=Kettle" },
    { id: 20, name: "Dinner Set", price: 1999, category: "Kitchen", description: "Dinner set", image: "https://via.placeholder.com/150?text=Dinner" }
    ]);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});