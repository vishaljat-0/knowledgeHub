import jwt from "jsonwebtoken";
import userModel from "../models/user.Schema.js";

export const authenticateUser = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized: Token missing",
    });
  }
  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decode.id);
    if (!user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      message: Unauthorized,
      error,
    });
  }
};

 export const logoutController = async (req, res) => {
  try {
    res.clearCookie("token");

    return res.status(200).json({
      message: "Logout successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: "Internal server error"
    });
  }
};