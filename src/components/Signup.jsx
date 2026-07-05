import React,{useState} from 'react'
import authService from '../appwrite/auth'
import{useNavigate,Link} from 'react-router-dom'
import { useForm } from 'react-hook-form'
import {Input, Button} from './index.js'
import { login as authLogin } from '../store/authSlice.js'
import { useDispatch } from 'react-redux';
import './Signup.css'
import authservice from '../appwrite/auth'



function Signup() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [error,setError] = useState("");
    const {register, handleSubmit,watch} = useForm()
    
    const name = watch("name")

    const signup = async (data)=>{
        try {
            console.log(data)
            setError("")
            const session = await authservice.signup(data)
             
             console.log("Session:", session);
             if (session) {
                const userData =await authService.getCurrentUser()
                console.log("User:", userData);
                if(userData) dispatch(authLogin(userData))
                navigate("/")
             }
        } catch (error) {
            setError(error.message)
        }
    }
  return (
    <div className='outerbox'>
      <div className='inner-box'>
        <form onSubmit={handleSubmit(signup)} className='form'>
            
            <div className='form-box'>
                

                <Input 
                label ="Email"
                type ="email"
                placeholder="Entr your email"
                className = "email-input"
                {...register("email",{
                    required: true,
                    validate: (value)=>/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/.test(value)|| "Email address must be valid address "

                })}
                />
                <Input
                label="Password: "
                placeholder="Enter your Password"
                className='password-input'
                {...register("name", {
                    required: true,
                })}
                />

                   <Input
                    label="confirm Password: "
                    type="password"
                    placeholder="confirm your password"
                    {...register("password", {
                        required: true,
                        validate: (value)=>value === name ||"Incorrect! Password do not match "
                    })}
                    />
                <Button type="submit" className="btn">Create Account</Button>
            </div>
        </form>
        {error&& <p className='error-msg'>{error}</p>}
        <p className='msg'>Already have an account </p>
        <Link to="/login" className='link'>Login</Link>
      </div>
    </div>
  )
}

export default Signup
