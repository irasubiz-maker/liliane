
import express from 'express'
import {Adduser } from '../controller/userController.js'

const UsRoute=express.Router()


UsRoute.post("/add",Adduser)

export default UsRoute;