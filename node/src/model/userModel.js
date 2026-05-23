import express from 'express'
import mongoose from 'mongoose'

import bcrypt from 'bcrypt'

const UserSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
})

const UserModel=new mongoose.model('users',UserSchema)

export default UserModel;