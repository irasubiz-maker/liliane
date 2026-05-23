 import express from 'express'

 import bcrypt from 'bcrypt'
 import SlotModel from '../model/parkingSlot.js'



 export const AddSlot=async (req,res)=>{

    const addS=await SlotModel.create(req.body)

try{

    if(addS){
        res.status(201).json({msg:"slot created"})
    }
    else{

        res.status(401).json({msg:"slot not created"})
    }
}
catch(err){

    console.log("error:",err)
}
        
        
    
 }


