import React, { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';

const App = () => {

  const [Name, setName] = useState("")
  const [email, setemail] = useState("")
  const [pass, setpass] = useState("")
  const [npass, setnpass] = useState("")
  const [showPass, setShowPass] = useState(false);
  const [showNPass, setShowNPass] = useState(false);

  const [error, seterror] = useState('')

  const formHandle = (e) => {
    e.preventDefault()
    console.log(Name, email, pass, npass);

    if (pass.length < 8) {
      seterror("password must be 8 characters long")
      return;
    }
    if (pass != npass) {
      seterror("password and confirm password must same")
      return;
    }

    if (!/[@#$%^&*.,]/.test(pass)) {
      seterror("password must contain any special charactor")
      return;
    }

    if (!/[A-Z]/.test(pass)) {
      seterror("password must contain any capital latter")
      return;
    }
    setName("")
    setemail('')
    setpass("")
    setnpass("")
    seterror('')


    toast.success('login successful ✅', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });

  }
  return (
    <div className='h-screen flex items-center justify-center'>
      <div className="min-h-82 flex flex-col items-center justify-center bg-white rounded-xl p-6 w-76 ">
        <h2 className='capitalize font-bold mb-5 text-xl'>create an  Account</h2>

        <form className='flex items-center flex-col gap-3'
          onSubmit={(e) => {
            formHandle(e)
          }}
        >

          <input className='border-2 px-4 py-1 border-gray-300 capitalize text-sm rounded-md w-full' type="text" placeholder='enter you  name'
            value={Name}
            onChange={(e) => {
              setName(e.target.value);

            }}
          />

          <input className='border-2 px-4 py-1 w-full border-gray-300 capitalize text-sm rounded-md' type="email" placeholder='enter you email'
            required
            value={email}
            onChange={(e) => {
              setemail(e.target.value)
            }}

          />


          <div className="relative w-full">
            <input
              className="border-2 px-4 py-1 w-full border-gray-300 text-sm rounded-md"
              type={showPass ? "text" : "password"}
              placeholder="enter password"
              required
              value={pass}
              onChange={(e) => setpass(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1 text-sm text-gray-400"
            >
              {showPass ? <EyeOff /> : <Eye />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative w-full">
            <input
              className="border-2 px-4 py-1 w-full border-gray-300 text-sm rounded-md"
              type={showNPass ? "text" : "password"}
              placeholder="confirm password"
              required
              value={npass}
              onChange={(e) => setnpass(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowNPass(!showNPass)}
              className="absolute right-3 top-1 text-sm text-gray-400"
            >
              {showNPass ? <EyeOff /> : <Eye />}
            </button>
          </div>

          {error && (
            <p className="text-red-500 font-[px] text-base text-center">{error}</p>
          )}

          <input type='submit' className="capitalize bg-blue-600 px-4 py-1 rounded-md text-white text-sm font-semibold cursor-pointer w-full mt-1" />

          <p className='text-[10px] text-center'>By registering, you agree to our terms & conditions and privacy policy.</p>

        </form>
        <ToastContainer />
      </div>
    </div>
  )
}

export default App

