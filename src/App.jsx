import React from 'react'
import { Route, Routes} from 'react-router'
import HomeScreen from './assets/Screens/HomeScreen'
import LoginScreen from './assets/Screens/LoginScreen'
import RegisterScreen from './assets/Screens/RegisterScreen'
import NotFoundScreen from './assets/Screens/NotFoundScreen'
import ContactDetailScreen from './assets/Screens/ContactDetailScreen'
import { ContactDetailContextProvider } from './Context/ContactDetailContext'
import ChatLayout from './Components/ChatLayout/ChatLayout'
  



export default function App (){
  
  return(
  <Routes>
      <Route 
        path='/' 
        element={<HomeScreen/>}
      />
      <Route
      path='/home'
      element={<HomeScreen/>}
      />
      <Route 
        path='/login' 
        element={<LoginScreen/>}
      />
      <Route 
        path='/register'
        element={<RegisterScreen/>}
      />

      <Route
      path='/contact/:contact_id'
      element={<ContactDetailContextProvider/>}
      >
        <Route element={<ChatLayout/>}>
          <Route
          index
          element={<ContactDetailScreen/>}
          />
          <Route
          path='profile'
          element={<ContactDetailScreen/>}
          />
        </Route>
      </Route>

      <Route
      path='/*'
      element={<NotFoundScreen/>}
      />

    </Routes>
  )
}

