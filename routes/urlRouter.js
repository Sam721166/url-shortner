const { Router } = require("express")
const urlRouter = Router()
const urlModel = require("../model/urlModel")
const shortid = require("shortid")

// short url create
urlRouter.post("/shortner", async (req, res) => {
    const body = req.body
    if(!body){
        return res.json({
            msg: "url is empty"
        })
    }
    shorturl = shortid(8)
    const url = await urlModel.create({
        shortId: shorturl,
        redirecturl: body.url,
        visitHistory: []
    })
    return res.json(url)
})


// get short url
urlRouter.get("/:shortId", async (req, res) => {
    const shortId = req.params.shortId
    const url = await urlModel.findOneAndUpdate(
        {
            shortId
        },
        {
            $push: {
                visitHistory: {timestamp: Date.now()}
            }
        }
    )
    res.redirect(url.redirecturl)
})


// analytics of an url
urlRouter.get("/analytics/:shortId", async (req, res) => {
    const shortId = req.params.shortId
    const result = await urlModel.findOne({shortId})
    return res.json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory
    })
}) 

module.exports = { urlRouter }