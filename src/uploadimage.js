const express = require('express');
const cors = require('cors');
const axios = require('axios');
const multer = require('multer');
const fs = require('fs');

const app = express();
app.use(cors());

const upload = multer({ dest: 'uploadedImage/' });

app.post('/upload', upload.single('image'), async (req, res) => {
  try {
    const path = req.file.path;
    const imageBuffer = fs.readFileSync(path);
    const base64Image = imageBuffer.toString('base64');

    // Call OpenAI API directly here
    const imageAnalyse = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Analyze this dog image and provide a detailed description for image generation purposes. Include: breed (or mix), primary and secondary fur colors, distinctive features (ear shape, size, facial features), and overall appearance. Be specific and concise. Format: Breed, colors, key features."
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:image/jpeg;base64,${base64Image}`
                }
              }
            ]
          }
        ],
        max_tokens: 300
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer `
        }
      }
    );
    
            const renderImage=await axios.post('https://api.openai.com/v1/images/generations',{
                model:'dall-e-3',
                prompt: "Professional studio portrait photograph of a Golden Labrador Retriever with golden-tan fur and floppy ears, wearing stylish black wayfarer sunglasses, centered perfectly in an elegant wooden picture frame with warm brown tones. The dog is positioned facing forward with the sunglasses prominently displayed. Neutral beige background, soft studio lighting, photorealistic, high quality, centered composition",
                n: 1,
                size: "1024x1024",
                quality: "standard",
                style: "natural"

            }, {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer `
        }
      });

        
      res.json(renderImage.data);
    

    // Send back the analysis result
  } catch (error) {
    console.error(error.response ? error.response.data : error.message);
    res.status(500).json({ error: "Image analysis failed" });
  }
});

app.listen(9000, () => {
  console.log("Server running on http://localhost:9000");
});
