import express from "express";
import routes from "./routes/index.js"

const app = express();
const PORT = 5500;

app.get("/",(req,res) =>{
  res.send("server  start");
})


 app.use("/api",router);




app.listen(PORT,() =>{

  console.log("Server is running 5500");
});

 
export default app;