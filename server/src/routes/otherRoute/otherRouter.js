// src/routes/otherRoute/otherRouter.js
const express = require("express");

const {
  createOtherProduct,
  getAllOtherProducts,
  getOtherProductById,
  updateOtherProduct,
  deleteOtherProduct,
} = require("./otherControler");

const OthersRouter = express.Router();

OthersRouter.post("/", createOtherProduct);
OthersRouter.get("/", getAllOtherProducts);
OthersRouter.get("/:id", getOtherProductById);
OthersRouter.put("/:id", updateOtherProduct);
OthersRouter.delete("/:id", deleteOtherProduct);

module.exports = OthersRouter;
