import { useState } from "react"

export default function FormularioAutores(){
    const [nombres, setNombres]= useState("");
     const [Apellidos, setApellidos]= useState("");
    return(
        <div className="Formulario">
         <div className="form contenedor">
            <input 
             placeholder="Nombres"
             type="text" value={nombres}
             onChange={(e)=> setNombres(e.target.value)}
             />
              <input 
             placeholder="Apellidos"
             type="text" value={Apellidos}
             onChange={(e)=> setApellidos(e.target.value)}
             />
         </div>
        </div>
    )
}