import express from "express";
import vApi from "./v1/index.js";


const router = express.Router();

//route mounting


router.use("/v1",v1Api);

export default router;