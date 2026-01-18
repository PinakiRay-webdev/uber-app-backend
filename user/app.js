import express from "express";
import userRouter from "./router/user.router.js";
import cookieParser from "cookie-parser";
import cors from "cors"
const app = express()

//middlewares
app.use(cors())
app.use(express.json())
app.use(cookieParser())
app.use(userRouter)

app.get('/', (req,res) =>{
    res.send(`welcome to the user service`)
})

export default app