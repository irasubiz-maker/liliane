
import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()

const Connect=()=>{
 const connect=  mongoose.connect(process.env.MONGO_URL)

if(connect){
    console.log("mongodb connected")
}
else{
    console.log("mongodb not connected")
}
}
export default Connect;