const mongoose = require("mongoose");

const othersproductschema = new mongoose.Schema(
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

module.exports = mongoose.model("others", othersproductschema);

