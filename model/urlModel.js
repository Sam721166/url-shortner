const mongoose  = require("mongoose");

const urlSchema = mongoose.Schema({
    shortId: {
        type: String,
        unique: true,
        required: true
    },
    redirecturl: {
        type: String,
        required: true
    },
    visitHistory:[{
        timestamp: { type: Number}
    }]
})

module.exports = mongoose.model("url", urlSchema)