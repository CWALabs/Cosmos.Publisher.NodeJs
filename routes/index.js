// routes/articles.js
import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();
const API_BASE_URL = process.env.API_BASE_URL

router.get('/pub/*', async (req, res) => {
    try {
        // Construct the API URL to fetch the image
        const apiUrl = `${API_BASE_URL}/Files/GetFile?path=${req.url}`;

        // Fetch the image data
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        // Get the image data as a readable stream
        const contentType = response.headers.get('content-type');
        const imageBuffer = await response.arrayBuffer();

        res.setHeader('Content-Type', contentType);
        res.send(Buffer.from(imageBuffer));

    } catch (error) {
        console.error('Error fetching image:', error);
        res.status(500).send('Error fetching image.');
    }
});

router.get('*', async (req, res) => {
    try {
        const apiUrl = `${API_BASE_URL}/Articles/GetArticle?path=${req.url}&includeLayout=true`;
        const response = await fetch(apiUrl); // Using native fetch
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const articleData = await response.json();

        // Render the EJS view with the API response
        res.render('index', { article: articleData });
    } catch (error) {
        console.error('Error fetching data:', error);
        res.status(500).send('Error fetching data data.');
    }
});

export default router;
