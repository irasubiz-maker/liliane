import mongoose from 'mongoose'



const SlotSchema=new mongoose.Schema({
    SlotNumber:{
        type:String,
        required:true
    },
    SlotStatus:{
        type:String,
        required:true
    }
    

})

const SlotModel=new mongoose.model('slot',SlotSchema)

export default  SlotModel;