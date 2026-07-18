const foodModel = require('../models/food.model')
 
const storageService = require('../service/storage.service')
const {v4:uuid}=require('uuid')
const likeModel = require('../models/like.Model')
const saveModel = require('../models/save.Model')


async function  createFood(req,res) {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Video file is required" })
        }

        const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid())

        const foodItem = await foodModel.create({
            name: req.body.name,
            description: req.body.description,
            video: fileUploadResult.url,
            foodPartner: req.foodPartner._id
        })
        res.status(201).json({
            message: "file uploaded",
            foodItem
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: "Failed to create food item", error: err.message })
    }
}

async function getFoodItem(req , res) {
    try {
        const foodItem = await foodModel.find({})
        res.status(200).json({
            message: "Food Item Fetched succesfully",
            food: foodItem
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: "Failed to fetch food items", error: err.message })
    }
}


async function likeFood(req, res) {
    const { foodId } = req.body;
    const user = req.user;

    const isAlreadyLiked = await likeModel.findOne({
        user: user._id,
        food: foodId
    })

    if (isAlreadyLiked) {
        await likeModel.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { likeCount: -1 }
        })

        return res.status(200).json({
            message: "Food unliked successfully"
        })
    }

    const like = await likeModel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { likeCount: 1 }
    })

    res.status(201).json({
        message: "Food liked successfully",
        like
    })

}

async function saveFood(req, res) {

    const { foodId } = req.body;
    const user = req.user;

    const isAlreadySaved = await saveModel.findOne({
        user: user._id,
        food: foodId
    })

    if (isAlreadySaved) {
        await saveModel.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { savesCount: -1 }
        })

        return res.status(200).json({
            message: "Food unsaved successfully"
        })
    }

    const save = await saveModel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { savesCount: 1 }
    })

    res.status(201).json({
        message: "Food saved successfully",
        save
    })

}

async function getSaveFood(req, res) {

    const user = req.user;

    const savedFoods = await saveModel.find({ user: user._id }).populate('food');

    if (!savedFoods || savedFoods.length === 0) {
        return res.status(404).json({ message: "No saved foods found" });
    }

    res.status(200).json({
        message: "Saved foods retrieved successfully",
        savedFoods
    });

}




module.exports={
 createFood,
 getFoodItem,
 likeFood,
 saveFood,
 getSaveFood
}