import React, { useContext, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ContactDetailContext } from '../../Context/ContactDetailContext'
import { ContactContext } from '../../Context/ContactContext'
import avatarDefault from '../../assets/avatar.svg'
import './ContactDetailScreen.css'

export default function ContactDetailScreen() {
  const contactDetailContextValues = useContext(ContactDetailContext)
  const contact_selected = contactDetailContextValues.contact_selected

  const contactContextValues = useContext(ContactContext)
  const crearMensaje = contactContextValues.crearMensaje

  const [texto, setTexto] = useState('')
  const listaMensajesRef = useRef(null)

  // al cambiar la cantidad de mensajes, hacemos scroll al final
  useEffect(() => {
    if (listaMensajesRef.current) {
      listaMensajesRef.current.scrollTop = listaMensajesRef.current.scrollHeight
    }
  }, [contact_selected?.id, contact_selected?.mensajes?.length])

  if (!contact_selected) {
    return (
      <div className="contact-detail contact-detail--vacio">
        Contacto no encontrado
      </div>
    )
  }

  function handleSubmit(event) {
    event.preventDefault()

    const contenido = texto.trim()
    if (!contenido) {
      return
    }

    crearMensaje(contact_selected.id, contenido)
    setTexto('')
  }

  return (
    <div className="contact-detail">
      <header className="contact-detail__header">
        <Link
          to="/home"
          className="contact-detail__volver"
          aria-label="Volver a la lista de contactos"
        >
          ←
        </Link>
        <img
          src={avatarDefault}
          alt={`Foto de ${contact_selected.nombre}`}
          className="contact-detail__avatar"
        />
        <div className="contact-detail__info">
          <h1 className="contact-detail__nombre">{contact_selected.nombre}</h1>
          <span className="contact-detail__conexion">{contact_selected.ultima_conexion}</span>
        </div>
      </header>

      <div className="contact-detail__mensajes" ref={listaMensajesRef}>
        {contact_selected.mensajes.map((mensaje, index) => (
          <div
            key={index}
            className={`mensaje ${
              mensaje.autor === 'YO' ? 'mensaje--propio' : 'mensaje--ajeno'
            }`}
          >
            <p className="mensaje__contenido">{mensaje.contenido}</p>
            <div className="mensaje__meta">
              <span>{mensaje.fecha}</span>
              {mensaje.autor === 'YO' && (
                <span className="mensaje__estado">{mensaje.estado}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <form className="contact-detail__form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={texto}
          onChange={(event) => setTexto(event.target.value)}
          placeholder="Escribí un mensaje"
          aria-label="Mensaje"
        />
        <button type="submit">Enviar</button>
      </form>
    </div>
  )
}
