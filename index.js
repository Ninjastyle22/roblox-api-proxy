const express = require("express");
const axios = require("axios");

const app = express();

// Forward Roblox API requests
app.get("/", async (req, res) => {
  let url = req.query.link;

  if (url) {
    try {
      let response = await axios.get("https://" + url);
      res.json(response.data);  // Return Roblox JSON data
    } catch (error) {
      console.log("Proxy error: " + error.message + " for URL: " + url);
      res.status(error.response?.status || 500).json({
        error: "Something went wrong: " + error.message,
        url: url
      });
    }
  } else {
    res.json({ error: "No URL provided. Use ?link=www.roblox.com/path/to/endpoint" });
  }
});

// Health check endpoint to keep service alive
app.get("/health", (req, res) => {
  res.json({ status: "Proxy is running!" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Roblox API proxy listening on port ${port}`);
});