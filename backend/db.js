const mongoose = require('mongoose')
const dbConnect = async()=>{
    await mongoose.connect('mongodb://localhost:27017/Product')
    console.log('db connected')
}

module.exports = dbConnect