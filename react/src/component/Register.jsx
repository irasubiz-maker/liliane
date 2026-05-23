import React from "react";
import { Link } from "react-router-dom";
import axios from "axios"

import { useState } from "react";
import { useNavigate } from "react-router-dom";




function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate=useNavigate()


const HandleRegister=(e)=>{
  e.preventDefault()
const send=  axios.post("http://localhost:5000/api/users/Adduser",{username,email,password})
  try{
    if(send){
      console.log("user created👍👍👍👍👍👍")
      navigate("/")
      
    }
    else("failed to be created")
  }

  catch(err){
    console.log(err)
  }
}


  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">

      <div className="bg-white w-[90%] sm:w-[400px] p-8 rounded-2xl shadow-2xl">

        <h1 className="text-3xl font-bold text-center text-gray-800">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-6">
          Register to get started
        </p>

        <form className="space-y-4" onSubmit={HandleRegister}>

          <input
            type="text"
            placeholder="Username"
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-pink-400"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
          />

          <input
            type="email"
            placeholder="Enter email"
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-pink-400"
            value={email}
               onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter password"
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-pink-400"
            value={password}
               onChange={(e)=>setPassword(e.target.value)}
          />

          <button type="submit"
            className="w-full bg-pink-600 hover:bg-pink-700 transition duration-300 text-white py-3 rounded-lg font-semibold"
          >
            Register
          </button>

        </form>

        <p className="text-center text-gray-600 mt-5">
          Already have an account?

          <Link
            to="/"
            className="text-pink-600 font-semibold ml-1 hover:underline"
          >
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;