const express = require('express')
const foodController = require('../controller/food.controller')
const authMiddleware = require("../middelware/auth.middleware")

const router = express.Router()

const multer = require('multer')


const upload = multer({
    storage:multer.memoryStorage()
})

router.post('/',authMiddleware.authfoodPartnerMiddleware,upload.single("video"), foodController.createFood)


router.get('/', foodController.getFoodItem)

router.post('/like',
    authMiddleware.authUserMiddleware,
    foodController.likeFood)


router.post('/save',
    authMiddleware.authUserMiddleware,
    foodController.saveFood
)


router.get('/save',
    authMiddleware.authUserMiddleware,
    foodController.getSaveFood
)



module.exports = router

