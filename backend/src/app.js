
const express = require("express")
const dotenv = require('dotenv')
dotenv.config()
const cookieParser = require('cookie-parser');

const authRauter = require('../routes/Auth.routes')

const foodRoutes = require('../routes/food.routes')

const  foodPartnerRoutes = require("../routes/foodPartner.routes")
const cors = require("cors")




const app = express()
app.use(express.json());
app.use(cookieParser());  
 

const allowedOrigins = [
  "http://localhost:5174",
  "http://localhost:5175"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));


   



app.use('/api/auth',authRauter)

app.use('/api/food',foodRoutes)

app.use('/api/food-partner' ,foodPartnerRoutes)










module.exports = app