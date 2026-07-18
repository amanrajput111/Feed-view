import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/auth-shared.css';
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
 

const Login = () => {


  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")



  const handleSubmit= async(e)=>{
   e.preventDefault()

  //  console.log(email,password)
try{
  const login = await axios.post('http://localhost:3000/api/auth/user/login',{
    email,
    password
  },
{
withCredentials:true
})

  localStorage.setItem('authUser', JSON.stringify({
    name: login.data.user?.fullName || email,
    type: 'user'
  }))

navigate('/')
}catch(err){
console.log(err)
}

  }

   



  return (
    <div className="auth-page-wrapper">
      <div className="auth-card" role="region" aria-labelledby="user-login-title">
        <header>
          <h1 id="user-login-title" className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Login</p>
        </header>
        <form className="auth-form" onSubmit={handleSubmit}  noValidate>
          <div className="field-group">
            <label htmlFor="email">Email</label>
            <input
            value={email}
            onChange={(e)=>{
              setEmail(e.target.value)
            }}
             id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
          </div>
          <div className="field-group">
            <label htmlFor="password">Password</label>
            <input

              value={password}
            onChange={(e)=>{
              setPassword(e.target.value)
            }}
            
            id="password" name="password" type="password" placeholder="••••••••" autoComplete="current-password" />
          </div>
          <button className="auth-submit" type="submit">Login</button>
        </form>
        <div className="auth-alt-action">
          New here? <Link to="/user/register">Create account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;