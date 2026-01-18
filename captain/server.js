import app from "./app.js";
import connectDB from "./config/db.config.js";

const port = 3002

app.listen(port, () =>{
    connectDB()
    console.log(`The captain server is listening on the port ${port}`)
}) 