import React, { useState } from 'react';
import axios from 'axios';

export const ImageUpload = () => {
  const [image, setImage] = useState(null);
  const [err,setErr]=useState({
    text:'',
    colr:''
  });
  const uploadImage = (e) => {
    const file = e.target.files[0]; // get first file
    if (!file) return;

    // Check file size (must be < 200 KB)
    if (file.size > 1024 * 1024) {
      alert("File size must be less than 200 KB");
      return;
    }

    // Create a temporary URL to check dimensions
    const imageUrl = URL.createObjectURL(file);
    const img = new Image();
    img.src = imageUrl;

    img.onload = async () => {
      if (img.width != img.height) {
        // ✅ Square image
       const res = await axios.post(
    "https://api.openai.com/v1/images/edits",
    {
      model: "dall-e-2",
      prompt: "Create a lovely gift basket with these items",
      // You must send image files as multipart/form-data
      // axios + FormData is needed here
    },
    {
      headers: {
        Authorization: `Bearer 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`,
        "Content-Type": "multipart/form-data",
      },
    }
  );
            console.log(res);
        setErr({
            text:'Image is valid',
            colr:'green'
        });

      } else {
        setErr({
            text:'Image is must be square',
            colr:'red'
        });
      }
    };
  };

  return (
    <div className="ImageContainer">
      <input type="file" name="image-upload" onChange={uploadImage} />
      <span style={{color:err.colr}}>{err.text}</span>
      {image && (
        <div>
          <h4>Preview:</h4>
          <img src={image} alt="Uploaded preview" width="200" />
        </div>
      )}
    </div>
  );
};
