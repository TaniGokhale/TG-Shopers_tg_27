const express = require("express");

const {
  createHomeProduct,
  getAllHomeProducts,
  getHomeProductById,
  updateHomeProduct,
  deleteHomeProduct,
} = require("./homeControler");

const HomeRouter = express.Router();

HomeRouter.post("/", createHomeProduct);        
HomeRouter.get("/", getAllHomeProducts);        
HomeRouter.get("/:id", getHomeProductById);    
HomeRouter.put("/:id", updateHomeProduct);     
HomeRouter.delete("/:id", deleteHomeProduct);  

module.exports = HomeRouter;
