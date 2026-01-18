import express from "express"
import expressProxy from "express-http-proxy"
const app = express()

app.use('/api/user', expressProxy('http://localhost:3001'))
app.use('/api/captain', expressProxy('http://localhost:3002'))

app.get('/',(req,res) =>{
    res.status(200).send('API Gateway....')
})

export default app