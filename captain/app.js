import express from "express";
import cookieParser from "cookie-parser";
import captainRouter from "./router/captain.router.js";
const app = express()

//middlewares
app.use(express.json())
app.use(cookieParser())
app.use(captainRouter)

app.get('/', (req,res) =>{
    res.send(`welcome to the captain service`)
})

export default app