import express from "express";
const paymentRoute = express.Router();

paymentRoute.get("/:id",(req,res)=>{
    res.json({
        message:"Payment successfull",
    });
});

export default paymentRoute;