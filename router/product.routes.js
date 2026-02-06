const express = require("express");
const router = express.Router();
const controller = require("../controller/product.controller");

router.get("/products", controller.getAll);
router.get("/products/:id", controller.getOne);
router.post("/products", controller.create);
router.post("/products/update/:id", controller.update);
router.get("/products/delete/:id", controller.remove);

module.exports = router;
