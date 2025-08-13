import Autores from "./main"

function TarjetaAutor (Apellido,nombre){
    return(
        <div className="tarjeta">
            <span>nombre:{nombre}</span>
            <span>apellido:{Apellido}</span>
        </div>
    )
}

export default function ListadoAutores(){
    return(
        <div className="listado">
            {Autores.map((autor,index)=>
            <TarjetaAutor
                key={autor.id}
                nombre={autor.nombre}
                apellido={autor.apellido}
            />
            )}

        </div>
    )
}