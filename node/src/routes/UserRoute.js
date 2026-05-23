import { AddUser,SelectUser} from "../controller/userController.js";
import express from 'express'


const UserRoute=express.Router()

UserRoute.post('/Adduser',AddUser)
UserRoute.GET('/GetUsers',SelectUser)





export default UserRoute