const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const axios = require('axios');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname)); // Serves your HTML/CSS files

// Function to fetch Live Data
async function fetchData() {
    try {
        // Fetching Bitcoin price as an example
        const crypto = await axios.get('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd');
        return { bitcoin: crypto.data.bitcoin.usd };
    } catch (error) {
        return { error: "Data unavailable" };
    }
}

// Send data to the frontend every 5 seconds
setInterval(async () => {
    const data = await fetchData();
    io.emit('pulse-update', data);
}, 5000);

server.listen(3000, () => {
    console.log('Pulse running at http://localhost:3000');
});