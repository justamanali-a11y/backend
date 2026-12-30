import userRoutes from "./user.route.js";
import productRoutes from "./product.route.js";
import paymentRoutes from "./payment.route.js";
import express from "express";


const v1Api = express.Router();

//rounting mounting

v1Api.use = ("/users",userRoutes);
v1Api.use = ("/users",productRoutes);
v1Api.use = ("/users",paymentRoutes);

export default v1Api;