import React,{useState,} from 'react'
import { useNavigate,Link } from 'react-router'
import { login as authLogin } from '../store/authSlice'
import {Button,Logo,Input} from './index'
import { useDispatch } from 'react-redux'
import authService from '../appwrite/auth'
import { useForm } from 'react-hook-form'
function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {register,handleSubmit} = useForm()
  const [error,setError] = useState('')
  const login = async (data) => {
    setError('')
    try {
      const session = await authService.login(data)
      if(session) {
        const userData = await authService.currentUser()
        if (userData) dispatch(authLogin(userData))
        navigate('/')
      }
    } catch (error) {
      setError(error.message)
    }
  }
  return (
    <div
     className='flex items-center justify-center w-full'
    >
      <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
        <div className="mb-2 flex justify-center">
                    <span className="inline-block w-full max-w-[100px]">
                        <Logo width="100%" />
                    </span>
        </div>
         <h2 className="text-center text-2xl font-bold leading-tight">LogIn to your account</h2>
         <p className="mt-2 text-center text-base text-black/60">
                    Don&apos;t have any account?&nbsp;
                    <Link
                        to="/signup"
                        className="font-medium text-primary transition-all duration-200 hover:underline"
                    >
                        Sign Up
                    </Link>
        </p>
        {error && <p className="text-red-600 mt-8 text-center">{error}</p>}
        <form onSubmit={handleSubmit(login)} className="mt-8">
          <div className="space-y-5">
            <Input
            label="Email"
            placeholder="Enter your email"
            type="email"
            {...register('email',{
              required:true,
              validate: {
                matchPattern: (value) =>/^[A-Z0-9._%+-]+@[A-Z0-9-]+(\.[A-Z0-9-]+)*\.[A-Z]{2,}$/i.test(value) || "Invalid email address"
              }
            
            })}
            />
            <Input
            label="Password"
            placeholder="Enter your password"
            type="password"
            {...register('password',{
              required:true,
              minLength: {value: 8, message: "Password must be at least 8 characters long"},
              validate: {
                hasNumber: (value) => /\d/.test(value) || "Password must contain at least one number",
                hasSpecialChar: (value) => /[!@#$%^&*(),.?":{}|<>]/.test(value) || "Password must contain at least one special character"
              },
            })}
            />
            <Button type="submit" 
            className="w-full"
            >Log In</Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login