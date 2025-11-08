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
    <div>
      <h1>login</h1>
      <input type="text" placeholder="username" onChange={(e) => setUserName(e.target.value)} />
      <input type="password" name="" id="" placeholder="password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleSubmit}>submit</button>
    </div>
  )
}

export default Login
