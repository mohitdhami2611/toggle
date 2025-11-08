import Login from './Compo/Login'
import Profile from './Compo/Profile'
import UserContextProvider from './Components/UserContextProvider'

const App = () => {
  return (
    <UserContextProvider>
      <Login/>
      <Profile/>
    </UserContextProvider>
  )
}

export default App
