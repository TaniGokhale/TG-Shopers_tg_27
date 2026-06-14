const express = require("express");

const {
  createMensProduct,
  getAllMensProducts,
  getMensProductById,
  updateMensProduct,
  deleteMensProduct,
} = require("./menController");

const router = express.Router();

/* CRUD ROUTES */
router.post("/", createMensProduct);          // POST /men
router.get("/", getAllMensProducts);          // GET  /men
router.get("/:id", getMensProductById);       // GET  /men/:id
router.put("/:id", updateMensProduct);        // PUT  /men/:id
router.patch("/:id", updateMensProduct);      // PATCH /men/:id
router.delete("/:id", deleteMensProduct);     // DELETE /men/:id

module.exports = router;
