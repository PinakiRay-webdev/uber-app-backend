import express from "express";
import { login, logout, register, viewProfile } from "../controller/user.controller.js";
import protect from "../middleware/protect.js";

const userRouter = express.Router()

userRouter.post('/register', register)
userRouter.post('/login', login)
userRouter.get('/logout', logout)
userRouter.get('/profile', protect, viewProfile)

export default userRouter