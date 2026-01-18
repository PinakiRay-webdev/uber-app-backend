import app from "./app.js";
import connectDB from "./config/db.config.js";

const port = 3001

app.listen(port, () =>{
    connectDB()
    console.log(`The user server is listening on the port ${port}`)
}) 