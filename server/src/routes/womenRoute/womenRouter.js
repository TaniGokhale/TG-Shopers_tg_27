const express = require("express");

const {
  createWomensProduct,
  getAllWomensProducts,
  getWomensProductById,
  updateWomensProduct,
  deleteWomensProduct
} = require("./womenControler");

const womenRouter = express.Router();

womenRouter.post("/", createWomensProduct);
womenRouter.get("/", getAllWomensProducts);
womenRouter.get("/:id", getWomensProductById);
womenRouter.put("/:id", updateWomensProduct);
womenRouter.delete("/:id", deleteWomensProduct);

module.exports = womenRouter;
