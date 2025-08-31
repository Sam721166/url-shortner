require("dotenv").config()
const express = require("express")
const app = express()
const {urlRouter} = require("./routes/urlRouter")
const conectDB = require("./config/db")

conectDB()
 
app.use(express.json())

app.use("/url", urlRouter)

app.listen(3000, () => {
    console.log("server is running...");
    
})