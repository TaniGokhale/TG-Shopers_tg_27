const express = require("express");

const {
  createKidsProduct,
  getAllKidsProducts,
  getKidsProductById,
  updateKidsProduct,
  deleteKidsProduct,
} = require("./kidControler");

const KidRouter = express.Router();

KidRouter.post("/", createKidsProduct);
KidRouter.get("/", getAllKidsProducts);
KidRouter.get("/:id", getKidsProductById);
KidRouter.put("/:id", updateKidsProduct);
KidRouter.patch("/:id", updateKidsProduct);
KidRouter.delete("/:id", deleteKidsProduct);

module.exports = KidRouter;
