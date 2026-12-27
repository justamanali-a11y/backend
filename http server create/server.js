// import http from "node:http";
//  //Return an instance of the http.Server class
// const server = http.createServer((req,res) => {
//     console.log("HTTP Method",req.method);
//     // console.log("Headers",req.headers);
//     // console.log("URL",req.url);
//     // console.log("HTTP Version",req.httpVersion);
//     // console.log("request received");
   
      
//     //  res.end ("<h1>Hello World</h1> <marks>This is my first server</marks>");
//     //  res.end(Json.stringify({name:"Aman",age:22}));
//     // // res.end("Hello World");
//     // console.log("request received");

//     let {url,method} = req;
//     if(url === "/") {
//       res.end("<h1>Welcome to the Ecommerece website</h1>");
      
//     } else if(url === "/shoes" && method === "GET") {
//       res.setHeader(content-type,"application/json");
//       res.end(JSON.stringify({name:"Nike",price:5000}));

//     } else if(url === "/shoes" && method === "POST") {
//       res.end("Shoes added successfully");

//     } else if(url === "/phones"){
//       res.setHeader("content-type","application/json");
//       res.end(JSON.stringify({name:"Iphone",price:100000}));

//     } else {
//        res.end("<h1>404 Page Not Found</h1>");
//     }
  

// server.listen(3000, () => {
//   console.log("Server is running on port 3000");
// }) 


// console.log("updated code");
// console.log("updated code");
// }



//  console.log("Headers", req.headers);
import http from "node:http";

// Return an instance of the http.Server class
const server = http.createServer((req, res) => {
    console.log("HTTP Method", req.method);

    let { url, method } = req;

    if (url === "/") {
        res.end("<h1>Welcome to the Ecommerece website</h1>");

    } else if (url === "/shoes" && method === "GET") {
        res.setHeader("content-type", "application/json");
        res.end(JSON.stringify({ name: "Nike", price: 5000 }));

    } else if (url === "/shoes" && method === "POST") {
       res.on("data", (chunk) => {
            console.log("Received data:", chunk.toString());
        });
        res.end("Shoes added successfully");

    } else if (url === "/phones") {
        res.setHeader("content-type", "application/json");
        res.end(JSON.stringify({ name: "Iphone", price: 100000 }));

    } else {
        res.end("<h1>404 Page Not Found</h1>");
    }
});

server.listen(2000, () => {
    console.log("Server is running on port 2000");
});

console.log("updated code");
console.log("updated code");


