import express from "express";

import * as UserController from "../../controllers/user.controller.js";

const userRoute = express.Router();

userRoute.get("/:id", UserController.getUser);
userRoute.get("/", UserController.getUsers);
userRoute.post("/", UserController.createUser);
userRoute.patch("/:id", UserController.updateUser);
userRoute.delete("/:id", UserController.deleteUser);
userRoute.put("/block/:id", UserController.blockUser);

export default userRoute;