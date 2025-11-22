    import axios from 'axios'
    import React, { useState } from 'react'

    const ImageUpload = () => {
    const [file, setFile] = useState(null);
    const[image,setImage]=useState('');

    const handleFileChange = (e) => {
        setFile(e.target.files[0]); // store selected file
    };

    const uploadImage = async () => {
        if (!file) {
        alert("Please select a file first!");
        return;
        }

        const formData = new FormData();
        formData.append("image", file); // "image" must match backend field name

        try {
        const res = await axios.post("http://localhost:9000/upload", formData, {
            headers: {
            "Content-Type": "multipart/form-data"
            }
        });
        setImage(res.data.data[0].url);
        } catch (err) {
        console.error(err);
        }
    };

    return (
        <div className='imageCont'>
        <input type="file" name="image" onChange={handleFileChange} />
        <button onClick={uploadImage}>Upload</button>
        <img src={image} width="200px" height="200px"/>
        </div>
    )
    }

    export default ImageUpload;
