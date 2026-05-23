
import { Link } from "react-router-dom";

function Login() {

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">

      <div className="bg-white w-[90%] sm:w-[400px] p-8 rounded-2xl shadow-2xl">

        <h1 className="text-3xl font-bold text-center text-gray-800">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-6">
          Login to continue
        </p>

        <form className="space-y-4">
           <input
          type="text"
          placeholder="Enter name"
          className="w-full p-3  border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
          
          />

          <input
            type="email"
            placeholder="Enter email"
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
          />
          

          <input
            type="password"
            placeholder="Enter password"
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
          />
         

          <button
            className="w-full bg-indigo-600 hover:bg-indigo-700 transition duration-300 text-white py-3 rounded-lg font-semibold"
          >
            Login
          </button>

        </form>

        <p className="text-center text-gray-600 mt-5">
          Don’t have an account?

          <Link
            to="/register"
            className="text-indigo-600 font-semibold ml-1 hover:underline"
          >
            Register
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;