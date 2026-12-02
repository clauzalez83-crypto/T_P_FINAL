import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { ContactContextProvider} from './Context/ContactContext.jsx'


createRoot(document.getElementById('root')).render(
   
  <BrowserRouter>
  <ContactContextProvider>
     <App/>
  </ContactContextProvider>
 </BrowserRouter>  
)


/*para poder usar el enrutador es que encierre al componente app dentro del react router */
