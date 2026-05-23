import express from 'express'
import employModel from '../model/employeeModel.js'

export default AddEmply=async(req,res)=>{
    const AddEmp=await employModel.create(req.body)


    try{
if(AddEmp){
    res.status(201).json({msg:"employee  inserted"})
}
else{
    res.status(401).json({msg:"employ not inserted"})
}


    }
    catch(err){
        console.log("Error:",err)

    }


}