import React from 'react'
import { Outlet, useParams } from 'react-router'
import Sidebar from '../Sidebar/Sidebar'
import './ChatLayout.css'

// Layout de chat: lista de contactos a la izquierda y detalle a la derecha
export default function ChatLayout({ children }) {
  const { contact_id } = useParams()
  // En mobile mostramos la lista o el chat según si hay un contacto seleccionado
  const modo = contact_id ? 'chat' : 'lista'

  return (
    <div className={`chat-layout chat-layout--${modo}`}>
      <Sidebar />
      <main className="chat-layout__main">
        {children ?? <Outlet />}
      </main>
    </div>
  )
}
