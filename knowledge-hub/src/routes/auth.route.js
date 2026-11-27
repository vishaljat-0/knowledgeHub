import { Router } from "express";
import { getmeController, loginController, registerController } from "../controllers/auth.controllers.js";
import { authenticateUser, logoutController } from "../middleware/auth.middleware.js";
const authRouter = Router();





authRouter.post("/register",registerController)
authRouter.post("/login",loginController)
authRouter.get("/getMe",authenticateUser,getmeController)
authRouter.get('/logOut',logoutController)





    
export default authRouter;
