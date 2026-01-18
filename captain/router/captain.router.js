import express from "express";
import {
  login,
  logout,
  register,
  toggleAvailability,
  viewProfile,
} from "../controller/captain.controller.js";
import protect from "../middleware/protect.js";

const captainRouter = express.Router();

captainRouter.post("/register", register);
captainRouter.post("/login", login);
captainRouter.get("/logout", logout);
captainRouter.get("/profile", protect, viewProfile);
captainRouter.patch("/togglestatus/:id", protect, toggleAvailability);

export default captainRouter;
