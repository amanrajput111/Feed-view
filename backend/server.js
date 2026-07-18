const app = require('./src/app')

const connectDB = require('./DB.js/db')



connectDB()











app.listen(3000,()=>{
    console.log("server is running port 3000")
})