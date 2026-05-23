import express from "express"
import mongoose from "mongoose"

const employSchema=new mongoose.Schema({

    firstName:{
        type:String,
        required:true
    },
    SecondName:{
        type:String,
        required:true
    },
    Position:{
        type:String,
        required:true
    },
    Telephone:{
        type:Number,
        required:true
    }
})

const employModel=mongoose.model("employ",employSchema)
export default employModel;