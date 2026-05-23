import UserModel from "../model/userModel.js";
import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
import { request, response } from "express";



export const AddUser=async (req,res)=>{
    const {username,email,password}=req.body

    try{
        const UserExist=await UserModel.findOne({email})

        if(UserExist) return res.status(200).json({msg:"user already exist"})
            const hashpassword=await bcrypt.hash(password,10)



        const Add=await UserModel.create({
            username,
            email,
            password:hashpassword
        })
        if(Add){
            res.status(202).json({msg:"user inserted",})
        }

        else{
            res.status(401).json({msg:"user not inserted"})
        }
    }
    catch(err){
console.log("Error:",err)
    }
}

export const SelectUser=async(req,res)=>{

    try{
const Select=await UserModel.find()

if(Select){
    res.status(200).json({msg:"user selected",Select})
}
else{
    res.status(401).json({msg:'user not selected'})
}
    }
    catch(err){
        console.log("Server error:",err)
    }

}
export const SelectOne=async (req,res)=>{
    try{
        const {id}=req.params

        const Onlyone=await UserModel.findById(id)

        if(Onlyone){
            res.status(200).json({msg:"onlyone user selected"})
        }
        else{
            res.status(400).json({msg:"only one user does not selected"})
        }
    }
    catch(err){
        console.log("Error:",err)
    }
}

























































// import userModel from '../model/Usermodel.js'
// import bcrypt from 'bcrypt'

// export const Adduser=async(req,res)=>{
//     const {name,email,password,position}=req.body

//     try{

//     const userExist=await userModel.findOne({email})

//     if(userExist) return res.status(200).json({msg:"user already exist"})  
//     const hashedpassword=await bcrypt.hash(password,10)

//     const add=await userModel.create({
//         name,
//         email,
//         password:hashedpassword,
//         position
    
//     })

//     if(add){
//         res.status(201).json({msg:"user insertded"})
//     }
//     else{
//         res.status(401).json({msg:"user not inserted"})
//     }
// }
// catch(err){
//     console.log("Error:",err)
// }
// }




// export const GetOne=async(req,res)=>{
//     try{
//     const {id}=req.params
//         const onlyOne=await userModel.findById(id)


//         if(onlyOne){
//             res.status(201).json({msg:"user selected",onlyOne})
//         }
//         else{
//             res.status(401).json({msg:"user not selected"})
//         }
//     }
//     catch(err){
//         console.log("Error:",err)
//     }

// }
// export const GetMany=async(req,res)=>{
//     try{
        
//         const Many=await userModel.find(req.body)
//         if(Many){
//             res.status(201).json({msg:"all user selected",Many})
//         }
//         else{
//             res.status(401).json({msg:"all user not selected"})
//         }

//     }
//     catch(err){
//         console.log("Error:",err)
//     }
// }

// export const deletUser=async(req,res)=>{
//     try{

//     const {id}=req.params
//     const delet=await userModel.findByIdAndDelete({_id:id})

//     if(!delet){
//         res.status(400).json({msg:"delete user fail"})
//     }
//     else {
//         return  res.status(200).json({msg:"delete user successfull",delet})
//     }
//     }catch(err){
//         console.log("server error",err)
//     }
// }