import { useState,useContext } from "react"
import UserContext from "../Components/UserContext"

const Login = () => {

    const [username, setUserName] = useState('')
    const [password, setPassword] = useState('')

    const {setUser} = useContext(UserContext)

    const handleSubmit = (e) => {
        e.preventDefault()
        setUser({username,password})
    }

  return (
    <div className="min-h-screen flex items-center justify-start bg-gray-100 pl-16">
      <div className="bg-white shadow-lg p-8 rounded-2xl w-[350px]">
        <h1 className="text-2xl font-semibold mb-6 text-center text-gray-800">Usecase of Context Api</h1>

        <input 
          type="text" 
          placeholder="username" 
          onChange={(e) => setUserName(e.target.value)}
          className="border w-full p-3 rounded-lg mb-4 focus:outline-none focus:ring focus:ring-blue-400"
        />

        <input 
          type="password" 
          placeholder="password" 
          onChange={(e) => setPassword(e.target.value)}
          className="border w-full p-3 rounded-lg mb-5 focus:outline-none focus:ring focus:ring-blue-400"
        />

        <button 
          onClick={handleSubmit}
          className="bg-blue-600 text-white font-semibold w-full p-3 rounded-lg hover:bg-blue-700 transition"
        >
          submit
        </button>
      </div>
    </div>
  )
}

export default Login
