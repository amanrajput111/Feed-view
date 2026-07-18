const express = require('express')
const authController = require('../controller/Auth.controller')
 

const router = express.Router()








router.post('/user/register' ,authController.registerUser)
router.post('/user/login' ,authController.loginUser)
router.get('/user/logout' ,authController.logoutUser)
router.post('/partner/register',authController.registerPartner)
router.post('/partner/login',authController.loginPartner)
router.get('/partner/logout',authController.logoutPartner)






module.exports =router