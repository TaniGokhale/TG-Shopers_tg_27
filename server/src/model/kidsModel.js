const mongoose = require("mongoose");

const kidsproductschema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
 
    },
    price: {
      type: Number,
      required:true
    },
    image: {
      type: String,
       required:true
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Kids", kidsproductschema);




























// let KidsData=[
   
//   {
//     id: 101,
//     name: "Classic Denim Jacket",
//     category: "Apparel",
//     gender: "Men",
//     price: 89.99,
//     currency: "USD",
//     inStock: true,
//     details: {
//       color: "Blue",
//       size: ["S", "M", "L", "XL"],
//       material: "100% Cotton"
//     },
//     imageUrl: "https://example.com/images/denim-jacket.jpg"
//   },
//   {
//     id: 102,
//     name: "Leather Wallet",
//     category: "Accessories",
//     gender: "Men",
//     price: 45.50,
//     currency: "USD",
//     inStock: false,
//     details: {
//       color: "Brown",
//       material: "Genuine Leather"
//     },
//     imageUrl: "https://example.com/images/leather-wallet.jpg"
//   },
//   {
//     id: 103,
//     name: "Running Sneakers",
//     category: "Footwear",
//     gender: "Men",
//     price: 120.00,
//     currency: "USD",
//     inStock: true,
//     details: {
//       color: "Black/White",
//       size: ["US 8", "US 9", "US 10", "US 11"],
//       brand: "Nike"
//     },
//     imageUrl: "https://example.com/images/running-sneakers.jpg"
//   }
// ];

// module.exports=KidsData
