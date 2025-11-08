import { useContext } from "react"
import UserContext from "../Components/UserContext"

const Profile = () => {

     const {user} = useContext(UserContext)

     if (!user) return (
        <div className="min-h-screen flex items-center justify-center bg-gray-200">
          <div className="text-gray-700 text-xl font-semibold">Please Login</div>
        </div>
     )

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 shadow-xl rounded-2xl text-center">
        <h1 className="text-3xl font-bold text-gray-800">Welcome {user.username}</h1>
      </div>
    </div>
  )
}

export default Profile
