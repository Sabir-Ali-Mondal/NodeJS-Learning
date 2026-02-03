const fs = require('fs');
const http = require('http');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    console.log(req.url);

    if (req.url === "/") {
        res.statusCode = 200;
        res.end('<h1> hiiii</h1>');
    } 
    else if (req.url === "/about") {
        res.statusCode = 200;
        res.end('<h1> wow</h1>');
    } 
    else if (req.url === "/hello") {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');
        const data = fs.readFileSync('index.html', 'utf-8');
        res.end(data);
    } 
    else {
        res.statusCode = 404;
        res.end('<h1> not found on server</h1>');
    }
});

server.listen(port, () => {
    console.log(`Server started at port ${port}`);
});