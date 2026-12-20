const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to record incoming leads
app.post('/api/lead', (req, res) => {
    const { name, phone, city, systemType, billAmount } = req.body;

    if (!name || !phone || !city) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    const logEntry =
        `[${timestamp}] Name: ${name} | Phone: ${phone} | City: ${city} | ` +
        `System: ${systemType} | Monthly Bill: ₹${billAmount}\n`;

    // Print to console (visible in Render/server logs)
    console.log('--- NEW SOLAR LEAD RECEIVED ---');
    console.log(logEntry.trim());
    console.log('-------------------------------');

    // Also save locally as a backup file
    try {
        fs.appendFileSync(path.join(__dirname, 'leads.log'), logEntry, 'utf8');
    } catch (err) {
        console.warn('Could not write to leads.log:', err.message);
    }

    res.status(200).json({ success: true, message: 'Lead recorded successfully' });
});
app.get('/api/installations', (req, res) => {
    const dirPath = path.join(__dirname, 'public', 'images', 'installation');
    console.log('Checking folder:', dirPath);
    console.log('Folder exists?', fs.existsSync(dirPath));

    if (!fs.existsSync(dirPath)) {
        return res.json([]);
    }

    const files = fs.readdirSync(dirPath);
    console.log('Files found:', files);

    const imageExtensions = /\.(jpe?g|png|webp|gif|bmp|avif)$/i;
    const images = files
        .filter(file => imageExtensions.test(file))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
        .map(file => `images/installation/${file}`);

    res.json(images);
});
// // API endpoint to dynamically list all photos in public/images/installation/
// app.get('/api/installations', (req, res) => {
//     const dirPath = path.join(__dirname, 'public', 'images', 'installation');
//
//     if (!fs.existsSync(dirPath)) {
//         return res.json([]);
//     }
//
//     try {
//         const imageExtensions = /\.(jpe?g|png|webp|gif|bmp|avif)$/i;
//         const files = fs.readdirSync(dirPath);
//         const images = files
//             .filter(file => imageExtensions.test(file))
//             .sort((a, b) => a.localeCompare(b, undefined, { numeric: true })) // sorts 2, 3... 10 properly
//             .map(file => `images/installation/${file}`);
//
//         res.json(images);
//     } catch (err) {
//         console.error('Error reading installation images:', err.message);
//         res.status(500).json([]);
//     }
// });
//
// Health check endpoint for hosting platforms
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', service: 'Solar Junction S.J Enterprises' });
});

// Fallback route to serve index.html (MUST be the last route)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Solar Junction server running at http://localhost:${PORT}`);
});