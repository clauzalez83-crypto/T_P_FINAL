//este contexto provee un contacto en particular
//este contexto funciona a nivel de router/*

import { createContext, useContext } from "react";
import { Outlet,useParams } from "react-router";
import { ContactContext } from "./ContactContext";

export const ContactDetailContext = createContext()

export function ContactDetailContextProvider ({ children }){
console.log ("contexto de detalle de contacto ACTIVADO")

//sirve para capturar los parametros de busquedas en la url 
// (/:lang/product/:product_id => /product/1 => use params={prodcuct_id: '1',lang: 'es'})
// /us/product/3 => useParams()={lang: 'us', product_id: '3'}
// / br/product/juan=> use Params= {lang: '1', product_id:'juan'}
// /1/product/pepe => useParams = {lang:'1', product_id:'pepe'}

const parametros_url =useParams()
console.log ("los parametros de esta URL son", parametros_url)

const contactContextValues= useContext(ContactContext)

// si no hay contact_id en la URL (por ejemplo en /home), mostramos el primer contacto
const contact_id = parametros_url.contact_id ?? contactContextValues.contacts[0]?.id
const contact_selected = contactContextValues.getContactById(contact_id)

console.log(contact_selected)

    const providerValues={
        contact_selected: contact_selected
    }

    return (
        <ContactDetailContext.Provider
        value={providerValues}>
            {children ?? <Outlet/>}
        </ContactDetailContext.Provider>       
    )
}
/*el componente Route NO PUEDE TENER COMO HIJOS a componentes DISTINTOS DE <Route>*/