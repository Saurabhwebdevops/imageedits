import fs from "fs";
import express from "express";
import OpenAI, { toFile } from "openai";

const app = express();
const client = new OpenAI({ apiKey:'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'});

const imageFiles = ["bath-bomb.png", "body-lotion.png", "incense-kit.png", "soap.png"];

const images = await Promise.all(
  imageFiles.map(async (file) =>
    await toFile(fs.createReadStream(file), file)
  )
);

const rsp = await client.images.edit({
  model: "gpt-image-1",
  image: images[0], // must be a single base image
  prompt: "Create a lovely gift basket with these four items in it",
});

const image_base64 = rsp.data[0].b64_json;
const image_bytes = Buffer.from(image_base64, "base64");
fs.writeFileSync("basket.png", image_bytes);
