const mongoose = require("mongoose")

const conectDB = async () => {
    try{
        const con = await mongoose.connect(process.env.MONGODB_URI)
        console.log("mongoDB is conected");
        
    } catch(err){
        console.log("mongoDB error: ", err);
        
    }
}

module.exports = conectDB 