const mongoose = require('mongoose')

const Productdetails = new mongoose.Schema({
    ProductName:{
        type: String,
        required: true
    },
    Cost:{
        type: Number,
        required: true

    },
  
    StockCount:{
        type: Number,
        required: true
    },
      expiryDate:{
        type: Date,
        required: true
    }
}) 
module.exports = mongoose.model("Form", Productdetails)