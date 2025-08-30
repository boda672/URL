const mongoose = require('mongoose');
const urlSchema = new mongoose.Schema({
    longurl : {
        type: String ,
        required : true 
    } ,
    shorturl : {
        type : String ,
        unique : true
    }
})
const URL = mongoose.model('URL' , urlSchema)
module.exports = URL