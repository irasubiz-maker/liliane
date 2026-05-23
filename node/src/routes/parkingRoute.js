import express from 'express'

import { AddSlot } from '../controller/parkingController.js'



const Sroute=express.Router()



Sroute.post("/addslot",AddSlot)


export  default Sroute