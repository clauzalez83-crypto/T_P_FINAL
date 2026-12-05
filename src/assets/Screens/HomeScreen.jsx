import React from 'react'
import ChatLayout from '../../Components/ChatLayout/ChatLayout'
import ContactDetailScreen from './ContactDetailScreen'
import { ContactDetailContextProvider } from '../../Context/ContactDetailContext'

export default function HomeScreen() {
  return (
    <ContactDetailContextProvider>
      <ChatLayout>
        <ContactDetailScreen />
      </ChatLayout>
    </ContactDetailContextProvider>
  )
}
