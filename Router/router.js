const express = require("express");
const URL = require("../moudle/shorturl");
const shortid = require("shortid");

const router = express.Router();
router.post('/shorten', async (req, res) => {
  try {
    const longurl  = req.body.longurl;
    const shorturl = shortid.generate()

    const newUrl = new URL ({longurl , shorturl})
    await newUrl.save()
    res.status(200).send(newUrl)

  } catch (e) {
    res.status(400).send({error : message});
  }
});

router.get('/:shorturl', async (req, res) => {
    try {
        const shorturl  = req.params.shorturl;
        const url = await URL.findOne({ shorturl });
        if (!url) {
            return res.status(404).send("URL not found" );
        }
        res.redirect(url.longurl);
    } catch (e) {
        res.status(500).send(e);
    }
});
module.exports = router
