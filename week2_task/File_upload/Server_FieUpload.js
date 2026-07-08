const fs = require('fs');
const http = require('http');
const path = require('path');

const port = 3000;
const host = 'localhost';

const server = http.createServer((req, res) => {
    res.setHeader('content-type', 'text/html');
    console.log(req.url);
    
    let filePath;

    if (req.url == '/home' || req.url == '/') {
        filePath = path.join(__dirname, 'index.html');
        res.statusCode = 200;
    } else if(req.url == '/about'){
        // filePath = path.join(__dirname,'about.html');
        filePath = "C:/Users/DELL/Desktop/about/about.html";
        res.statusCode = 200;
    }
    else if (req.url == '/about') {
        filePath = path.join(__dirname, 'about.html');
        res.statusCode = 200;
    }
    else {
        res.statusCode = 404;
        res.end('<h1>404 - Page Not Found</h1>');
        return; // Exit early
    }
    
    fs.readFile(filePath, (err, data) => {
        if (err) {
            console.log(err.message);
            res.statusCode = 500;
            res.end("<h1>500 - Server Error</h1>");
        } else {
            res.write(data);
            res.end();
        }
    });
});

server.listen(port, host, (err) => {
    if (err) {
        console.log(err.message);
    } else {
        console.log('Server is running on http://' + host + ':' + port);
    }
});