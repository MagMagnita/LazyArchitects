// server.js
const cds = require('@sap/cds');
const express = require('express');
const path = require('path');

cds.on('bootstrap', (app) => {

    if(process.env.SERVER_MODE === 'production'){
        // Serve static files from the React app build directory
        app.use(express.static(path.join(__dirname, 'app/build')));

        // Handle any other routes and serve the index.html
        app.get('*', (req, res) => {
            res.sendFile(path.join(__dirname, 'app/build', 'index.html'));
        });
    } else {
        // Development mode to not serve static files
        console.log('Running in development mode. React app not served.');
    }
});

module.exports = cds.server; // Delegate to default server.js