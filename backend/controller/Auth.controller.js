const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model')
const foodPartnerModel = require('../models/foodPartner')
const bcrypt = require('bcryptjs')


//Register user Api-----------------------------------

async function registerUser(req, res) {
    try {
        const { fullName, email, password } = req.body;

        const isUserAlreadyExists = await userModel.findOne({ email })

        if (isUserAlreadyExists) {
            return res.status(400).json({
                message: "User already exists"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            fullName,
            email,
            password: hashedPassword
        })

        const token = jwt.sign({
            id: user._id,
        }, process.env.JWT_SECRET, { expiresIn: '7d' })

        res.cookie("token", token, { httpOnly: true, sameSite: 'lax' })

        res.status(201).json({
            message: "User register succesfully",
            user: {
                _id: user._id,
                email: user.email,
                fullName: user.fullName
            }
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: "Registration failed", error: err.message })
    }
}

//login user api-----------------------------------------

async function loginUser(req, res) {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email })

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password"
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            return res.status(400).json({
                message: "Invalid email or password"
            })
        }

        const token = jwt.sign({
            id: user._id,
        }, process.env.JWT_SECRET, { expiresIn: '7d' })

        res.cookie("token", token, { httpOnly: true, sameSite: 'lax' })

        res.status(200).json({
            message: "User login succesfully",
            user: {
                _id: user._id,
                email: user.email,
                fullName: user.fullName
            }
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: "Login failed", error: err.message })
    }
}


//logout user api--------------------------------------

function logoutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "User logout succesfully"
    })
}


//foodPartner register--------------------------------

async function registerPartner(req, res) {
    try {
        const { name, email, password, phone, address, contactName } = req.body;

        const isfoodPartner = await foodPartnerModel.findOne({ email })

        if (isfoodPartner) {
            return res.status(400).json({
                message: "foodPartner is already exists"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const foodPartner = await foodPartnerModel.create({
            name,
            password: hashedPassword,
            email,
            address,
            phone,
            contactName
        })

        const token = jwt.sign({
            id: foodPartner._id,
        }, process.env.JWT_SECRET, { expiresIn: '7d' })

        res.cookie("token", token, { httpOnly: true, sameSite: 'lax' })

        res.status(201).json({
            message: "foodPartner is registered succesfully",
            name: foodPartner.name,
            email: foodPartner.email,
            _id: foodPartner._id
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: "Partner registration failed", error: err.message })
    }
}


//Login food Partner-----------------------------------------

async function loginPartner(req, res) {
    try {
        const { email, password } = req.body;

        const foodPartner = await foodPartnerModel.findOne({ email })

        if (!foodPartner) {
            return res.status(400).json({
                message: "Invalid Details"
            })
        }

        const isPasswordValid = await bcrypt.compare(password, foodPartner.password)

        if (!isPasswordValid) {
            return res.status(400).json({
                message: "Invalid Details"
            })
        }

        const token = jwt.sign({
            id: foodPartner._id,
        }, process.env.JWT_SECRET, { expiresIn: '7d' })

        res.cookie("token", token, { httpOnly: true, sameSite: 'lax' })

        res.status(200).json({
            message: "partner login succesfully",
            id: foodPartner._id,
            name: foodPartner.name,
            email: foodPartner.email
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: "Partner login failed", error: err.message })
    }
}


async function logoutPartner(req, res) {
    res.clearCookie('token')
    res.status(200).json({
        message: "logout succesfully"
    })
}


module.exports = { registerUser, loginUser, logoutUser, registerPartner, loginPartner, logoutPartner }
