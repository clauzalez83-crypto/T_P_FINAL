import React,{useContext} from 'react'
import { ContactContext } from '../../Context/ContactContext'
import { Link } from 'react-router'

export default function ContactList({ searchTerm = '' }) {
/*cuando consumimos el contexto mediante useContext()
la funcion nos retornara eñ "values" prop del <context.Provider></.Provider>
en este aso result es igual a providervalues en ContactContext
*/
//consumimos el estado global ddecontactContext
    const result= useContext(ContactContext)
//utiliamos especificamente la lista de contactos 
    const contacts = result.contacts
//normalizamos el texto del buscador (sin espacios ni mayusculas)
    const term = searchTerm.trim().toLowerCase()
//filtramos por nombre: si el buscador esta vacio se muestran todos
    const filteredContacts = term
        ? contacts.filter((contact) => contact.nombre.toLowerCase().includes(term))
        : contacts
// si la lista de contactos esta acia dar x mmensaje
    if(contacts.length=== 0){
        return <span>No hay contactos agregados</span>
    }

    //si ningun contacto coincide con la busqueda
    if(filteredContacts.length=== 0){
        return <span>No se encontraron contactos</span>
    }

    //sino
    //Generamos una lista de contactos JSX (tarjetas)
    const contactListJSX = []

    //por cada contactos vamos llenando la lista de tarjetas
    for(const contact of filteredContacts){
        let ultimo_mensaje = contact.mensajes [contact.mensajes.length -1].contenido
        contactListJSX.push(
            //usamos el id del contacto como clave unica de cada tarjeta (React pide esto)
            <Link key={contact.id}to={'/contact/'+ contact.id}>
                <h2>{contact.nombre}</h2>
                <p>{ultimo_mensaje}</p>
                <div>{contact.ultima_conexion}</div>
            </Link>
        )
    }   
     return (
    <div>
        {contactListJSX}
        </div>
  )
}
