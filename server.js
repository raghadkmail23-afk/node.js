
const http = require("http");
function getUsers() {
    return [
        { id: 1, name: "Raghad" },
        { id: 2, name: "Ahmad" }
    ];
}

function getStudents(){
    return [
        {id:1 , name :"ali" , age:20},
        {id:2 , name :"saly" , age:25}
    ];
}
function getProducts() {
    return [
        { id: 1, name: "Laptop", price: 500 },
        { id: 2, name: "Mouse", price: 20 }
    ];
}

const server1= http.createServer((req,res)=>{
    if(req.url=="/students" && req.method=="GET"){

        const students=getStudents();
        res.writeHead(200, {
            "Content-Type": "application/json"
        });
        res.end(JSON.stringify(students));
    }
})


const server = http.createServer((req, res) => {
    if (req.url === "/users" && req.method === "GET") {
        const users = getUsers();
        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(users));

    } else if (req.url === "/products" && req.method === "GET") {
        const products = getProducts();
        res.writeHead(200, {
            "Content-Type": "application/json"
        });
        res.end(JSON.stringify(products));
    } else {
        res.writeHead(404, {
            "Content-Type": "text/plain"
        });
        res.end("Route Not Found");

    }

});
server.listen(3000, () => {
    console.log("Server running on port 3000");
});
server1.listen(3001, () => {
    console.log("Server running on port 3001");
});
