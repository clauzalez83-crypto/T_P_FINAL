import { createContext, useState } from "react"
import { useParams } from "react-router"

//creamos el contexto
export const ContactContext = createContext()

//creamos el componente proveedor de contexto
export function ContactContextProvider (props){
  console.log("contexto de contactos general activado") 
const [contacts,setContacts]= useState(initialContactState)

function getContactById(contact_id){
    for(const contact of contacts){
        if (Number(contact.id) === Number(contact_id)){
            return contact
        }
    }
    return nul
}

// este providervalues es el objeto que retorn(a mi objeto cuando se lo quiere consumir
const providerValues ={
    contacts: contacts,
    getContactById: getContactById
 }
    return (
        <ContactContext.Provider
         value= {providerValues}
         >
          {props.children}
       </ContactContext.Provider>
    )
}       





const initialContactState=  [
            {
                nombre: 'Pepe',
                id: 1,
                ultima_conexion: 'Hoy 17:31',
                estado: 'Baila y se feliz que la vida es una.',
                mensajes: [
                    {
                        autor: 'YO',
                        contenido: "Hola!",
                        estado: "VISTO",
                        fecha: "Hoy a las 15:30"
                    },
                    {
                        autor: 'Pepe',
                        contenido: "Hola!",
                        estado: "VISTO",
                        fecha: "Hoy a las 16:30"
                    },
                    {
                        autor: 'YO',
                        contenido: "Que tal?",
                        estado: "RECIBIDO",
                        fecha: "Hoy a las 19:30"
                    }
                ]
            },
            {
                nombre: 'Maria',
                id: 2,
                ultima_conexion: 'Hoy 14:30',
                estado: 'vamos a comer empanadas.',
                mensajes: [
                    {
                        autor: 'YO',
                        contenido: "Hola!",
                        estado: "VISTO",
                        fecha: "Hoy a las 15:30"
                    },
                    {
                        autor: 'Maria',
                        contenido: "Hola!",
                        estado: "VISTO",
                        fecha: "Hoy a las 16:30"
                    },
                    {
                        autor: 'YO',
                        contenido: "venis a las 20hs?",
                        estado: "RECIBIDO",
                        fecha: "Hoy a las 19:30"
                    }
                ]
            },

            {
                nombre: 'Brenda',
                id: 3,
                ultima_conexion: 'Hoy 22:30',
                estado: 'de vacaciones.',
                mensajes: [
                    {
                        autor: 'YO',
                        contenido: "che sacaste el pasaje?",
                        estado: "VISTO",
                        fecha: "Hoy a las 22:01"
                    },
                    {
                        autor: 'Brenda',
                        contenido: "Hola, se me vencio la TC!",
                        estado: "VISTO",
                        fecha: "Hoy a las 22:09"
                    },
                ]
            },
              {
                nombre: 'Fabian',
                id: 4,
                ultima_conexion: 'Hoy 23:00',
                estado: 'la pelota no se mancha.',
                mensajes: [
                    {
                        autor: 'YO',
                        contenido: "como salio el partido?",
                        estado: "VISTO",
                        fecha: "Hoy a las 22:50"
                    },
                    {
                        autor: 'Fabian',
                        contenido: "No fui amigo, fui a visitar a mi Mamá",
                        estado: "VISTO",
                        fecha: "Hoy a las 22:55"
                    },
                ]
            }
        ]



