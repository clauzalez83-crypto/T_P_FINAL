//este contexto provee un contacto en particular
//este cpntexto funciona  anivel de router/*

import { createContext, useContext } from "react";
import { Outlet,useParams } from "react-router";
import { ContactContext } from "./ContactContext";

export const ContactDetailContext = createContext()

export function ContactDetailContextProvider (){
console.log ("contexto de detalle de contacto ACTIVADO")

//sirve para capturar los parametros de busquedas en la url 
// (/:lang/product/:product_id => /product/1 => use params={prodcuct_id: '1',lang: 'es'})
// /us/product/3 => useParams()={lang: 'us', product_id: '3'}
// / br/product/juan=> use Params= {lang: '1', product_id:'juan'}
// /1/product/pepe => useParams = {lang:'1', product_id:'pepe'}

const parametros_url =useParams()
console.log ("los parametros de esta URL son, parametros_url")

const contactContextValues= useContext(ContactContext)
const contact_selected = contactContextValues.getContactById(parametros_url.contact_id)

console.log(contact_selected)

    const providerValues={
        contact_selected: contact_selected
    }

    return (
        <ContactDetailContext.Provider
        value={providerValues}>
            <Outlet/>
        </ContactDetailContext.Provider>       
    )
}
/*el componente Route NO PUEDE TENER COMO HIJOS a componentes DISTINTOS DE <Route>*/