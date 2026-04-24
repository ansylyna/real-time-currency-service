const express = require("express");
const axios = require("axios");
const router = express.Router();
const redis = require("./redis");

router.get("/rate/:currency", async (req, res) => {
    const { currency } = req.params;

    const cacheKey = `rate:${currency}`;

    const cached = await redis.get(cacheKey);
    if (cached) {
        return res.json({ source: "cache", data: JSON.parse(cached) });
    }

    try {
        const response = await axios.get(process.env.API_URL, {
            params: { access_key: process.env.API_KEY }
        });

        const rate = response.data.rates[currency];

        await redis.setEx(cacheKey, process.env.CACHE_TTL, JSON.stringify(rate));

        res.json({ source: "api", data: rate });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "API fetch failed" });
    }
});

module.exports = router;
