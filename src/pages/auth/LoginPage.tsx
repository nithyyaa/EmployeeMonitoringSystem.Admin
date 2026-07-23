import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";


function LoginPage() {


  const [email, setEmail] =
    useState("");


  const [password, setPassword] =
    useState("");


  const navigate = useNavigate();





  const handleLogin = async () => {


    try {


      const response =
        await api.post(
          "/auth/login",
          {
            email,
            password,
          }
        );



      localStorage.setItem(
        "token",
        response.data.token
      );


      localStorage.setItem(
        "employeeId",
        response.data.employeeId
      );


      localStorage.setItem(
        "employeeName",
        response.data.employeeName
      );


      localStorage.setItem(
        "role",
        response.data.role
      );



      console.log(response.data);



      alert(
        "Login successful!"
      );


      navigate("/");


    }
    catch(error)
    {

      console.error(error);


      alert(
        "Invalid email or password."
      );

    }


  };







  return (

    <div
      style={{
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        height:"100vh",
        background:"#f5f5f5",
      }}
    >


      <div
        style={{
          width:"350px",
          background:"#ffffff",
          padding:"30px",
          borderRadius:"8px",
          boxShadow:"0 0 10px rgba(0,0,0,0.1)",
        }}
      >


        <h2>
          Admin Login
        </h2>




        <div>

          <label>
            Email
          </label>


          <input
            type="email"
            value={email}
            onChange={
              (e)=>
                setEmail(e.target.value)
            }
            style={{
              width:"100%",
              padding:"10px",
              marginTop:"5px",
            }}
          />

        </div>





        <br />





        <div>

          <label>
            Password
          </label>


          <input
            type="password"
            value={password}
            onChange={
              (e)=>
                setPassword(e.target.value)
            }
            style={{
              width:"100%",
              padding:"10px",
              marginTop:"5px",
            }}
          />

        </div>





        <br />





        <button
          onClick={handleLogin}
          style={{
            width:"100%",
            padding:"10px",
            cursor:"pointer",
          }}
        >

          Login

        </button>



      </div>


    </div>

  );

}


export default LoginPage;