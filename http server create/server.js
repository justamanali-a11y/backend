import http from "node:http";
 //Return an instance of the http.Server class
const server = http.createServer((req,res) =>{
    // console.log("HTTP Method",req.method);
    // console.log("Headers",req.headers);
    // console.log("URL",req.url);
    // console.log("HTTP Version",req.httpVersion);
    // console.log("request received");
   
      
    //  res.end ("<h1>Hello World</h1> <marks>This is my first server</marks>");
    //  res.end(Json.stringify({name:"Aman",age:22}));
    // // res.end("Hello World");
    // console.log("request received");

      let url = req.url;
      if(url === "/"){
        res.end("<h1>Hello World</h1> <marks>This is my first server</marks>");
      }else if(url === "/about"){
        res.end("<h1>About Page</h1> <marks>This is about page</marks>");
      }else if(url === "/contact"){
        res.end("<h1>Contact Page</h1> <marks>This is contact page</marks>");
      }else{
        res.end("<h1>404 Not Found</h1> <marks>This page is not found</marks>");
      }
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
}) 

console.log("updated code");
console.log("updated code");