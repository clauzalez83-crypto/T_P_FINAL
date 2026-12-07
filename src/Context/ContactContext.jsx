import { createContext, useState } from "react"

//creamos el contexto
export const ContactContext = createContext()

//creamos el componente proveedor de contexto
export function ContactContextProvider (props){
  console.log("contexto de contactos general activado") 
const [contacts, setContacts]= useState(initialContactState)

function getContactById(contact_id){
    for(const contact of contacts){
        if (Number(contact.id) === Number(contact_id)){
            return contact
        }
    }
    return null
}

// crea un mensaje y lo agrega al contacto con ese id (si existe)
function crearMensaje(user_id, content){
    const contactoExiste = contacts.some(
        (contact) => Number(contact.id) === Number(user_id)
    )

    if (!contactoExiste){
        return null
    }

    const ahora = new Date()
    const hora = `${ahora.getHours()}:${String(ahora.getMinutes()).padStart(2, '0')}`

    const nuevoMensaje = {
        autor: 'YO',
        contenido: content,
        estado: 'RECIBIDO',
        fecha: `Hoy a las ${hora}`
    }

    setContacts((contactosActuales) =>
        contactosActuales.map((contact) =>
            Number(contact.id) === Number(user_id)
                ? { ...contact, mensajes: [...contact.mensajes, nuevoMensaje] }
                : contact
        )
    )

    return nuevoMensaje
}

// este providervalues es el objeto que retorn(a mi objeto cuando se lo quiere consumir
const providerValues ={
    contacts: contacts,
    getContactById: getContactById,
    crearMensaje: crearMensaje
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
            },
            {
                nombre: 'Lorena',
                id: 5,
                ultima_conexion: 'Hoy 02:40',
                estado: 'extrañando ando....',
                mensajes: [
                    {
                        autor: 'YO',
                        contenido: "que vas hacer mña, venis a la juntada?",
                        estado: "VISTO",
                        fecha: "Hoy a las 23:50"
                    },
                    {
                        autor: 'Lorena',
                        contenido: "Si, pero voy a llegar tarde, dejenme empanadas!",
                        estado: "VISTO",
                        fecha: "Hoy a las 00:15"
                    },
                ]
            }
        ]



