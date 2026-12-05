import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from '../../components/api';
import { jwtDecode } from "jwt-decode";

function Login() {
  
  const navigate = useNavigate();

  const [logindata, setLogindata] = useState({
    email: "",
    password: ""
  });

  function handleChange(e) {
    e.preventDefault();
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value
    });
  }

  const handlesubmit = async(e) => {
        e.preventDefault();
        //const registerdata = location.state;

        try{
         const response = await API.post("/api/auth/login", logindata)
      if(response.data.success === true){
        
        const token = response.data.token;
        localStorage.setItem("token", response.data.token)
        const decode = jwtDecode(token);
      

            if (decode.role === "admin") {
                alert("login success");
                navigate("/admin");
            }
            else {
                alert("login success");
                navigate("/dashboard", { state: response.data.user });
            }
      
      }
    } catch (error) {
    console.log(error);
    alert(error.response?.data?.message || "Login failed");
     }
  };

  return (
   <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-green-50 to-teal-100 px-4">

      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-xl">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-teal-700">
            ReTechLoop
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Smart Electronics Repair & E-Waste Management
          </p>
        </div>

        <h2 className="text-2xl font-semibold text-gray-800">
          Welcome Back!
        </h2>

        <p className="text-gray-500 text-sm mt-2 mb-7">
          Login to continue to your account.
        </p>

        <form onSubmit={handlesubmit} className="w-full max-w-md bg-green-200 p-8 rounded-xl shadow-xl">

          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              email
            </label>

            <input type="email" name="email" placeholder="Enter your email" value={logindata.email} onChange={handleChange}
            required className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"/>
          </div>

          <div className="mb-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>

            <input type="password" name="password" placeholder="Enter your password" value={logindata.password} onChange={handleChange}
            required className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500" />
          </div>

          <button
            type="submit"
            className="w-full bg-teal-700 hover:bg-teal-800 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md">Login
          </button>

        </form>

        <p className="text-center text-sm text-gray-500 mt-7">
          Don't have an account?{" "}

          <span onClick={() => navigate("/register")}
            className="text-teal-700 font-semibold cursor-pointer hover:underline"
          >Register</span></p>
        </div>
    </div>
  );
}

export default Login;