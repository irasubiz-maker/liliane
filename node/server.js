import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import Connect from './src/config/db.js'
import UsRoute from './src/routes/UserRoute.js'
import Sroute from './src/routes/parkingRoute.js'

const app=express()
app.use(cors())
app.use(express.json())
dotenv.config()

Connect();



app.use("/api/users",UsRoute)
app.use("/api/slot",Sroute)

const PORT=process.env.PORT

app.listen(PORT,()=>{
    console.log(`server is running on : ${PORT}`)
})
