const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");
const axios=require('axios');
const env=require('dotenv');
const app = express();
app.use(cors());
app.use(express.json());
app.use(env.config());



app.get("/generate", async (req, res) => {
  const query=req.query.prompt;
  
try {
  const result = await axios.post(
    "https://api.openai.com/v1/images/generations",
    {
      model: "dall-e-2",
      prompt: query,
      size: "1024x1024",
      n: 1
    },
    {
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      }
    }
  );

  // Send back only the image URL
  res.json({ imageUrl: result.data.data[0].url });

} catch (err) {
  console.error("Error generating image:", err.message);
  res.status(500).json({ error: err.message });
}

});

app.listen(9000, () => console.log("Server running on 9000"));
