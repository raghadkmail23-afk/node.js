const http = require("http");

const server = http.createServer((req, res) => {

    if (req.url === "/products" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        const products = [
            { name: "Laptop", price: 500 },
            { name: "Mouse", price: 20 }
        ];

        res.end(JSON.stringify(products));

    } else {

        res.writeHead(404, {
            "Content-Type": "text/plain"
        });

        res.end("Page Not Found");

    }

});

server.listen(3000);