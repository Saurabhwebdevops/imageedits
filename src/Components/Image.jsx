import React, { useState } from 'react';
import axios from 'axios';

const Image = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState();
  const [loading, setLoading] = useState(false); // new state

  const generateImage = async () => {
    try {
      setLoading(true); // start loading
      const sendData = await axios.get(`http://localhost:9000/generate?prompt=${prompt}`);
      setResponse(sendData.data.imageUrl);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false); // stop loading
    }
  };

  return (
    <div className='ImageContainer'>
      <input 
        type="text" 
        name="prompt" 
        id="prompt" 
        value={prompt} 
        onChange={(e) => setPrompt(e.target.value)} 
      />
      <button onClick={generateImage} disabled={loading}>
        {loading ? "Please wait…" : "Generate Image"}
      </button>
      {response && (
        <img src={response} width="200px" height="200px" alt="Generated" />
      )}
    </div>
  );
};

export default Image;
