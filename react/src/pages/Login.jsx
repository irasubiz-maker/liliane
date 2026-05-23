import React ,{useState} from "react";
import {Link,useNavigation} from "react-router-dom"
import API from "../component/api"
 function Login(){
     const [username,setUsername]=useState("")
     const [email,setEmail]=useState("")
     const [password,setPassword]=useState("")
     const [errorMessage,setErrorMessage]=useState("")
     const navigate=useNavigation()


     const handleLogin=async(e)=>{
        e.preventDefault()

        try{

            const res=API.post("/user/login",{username,email,password})
            alert((await res).data.msg);
            localStorage.setItem("token",res.data.msg)
                setErrorMessage('')
                navigate("/login")
            
        }
        catch(err){
            console.log(err)
            setErrorMessage(err.response?.data?.msg)

        }

     }

     return(
        <>
        <div className="bg-blue-400 justify-center items-center">
            <div className="">


            </div>


        </div>
        
        </>
     )
 }

 export default Login