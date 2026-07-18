const express = require('express');
const foodPartnerController = require("../controller/foodPartner.controller");
const authMiddleware = require("../middelware/auth.middleware");

const router = express.Router();


/* /api/food-partner/:id */
router.get("/:id",
    authMiddleware.authUserMiddleware,
    foodPartnerController.getFoodPartnerById)

module.exports = router;