'use client'
import React from 'react'


import { useState } from 'react'

interface Notas {
  id: string;
  contenido: string;
  tiempo: string;
}

export default function LogicaNotas () {
    const [contenidoNota, setContenidoNota] = useState<string>('')
    const [notasGuardadas, setNotasGuardadas] = useState<Notas[]>([])

    const manejarCambioNota = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setContenidoNota(event.target.value)
    }

    const manejarGuardarNota = () => {
        if (contenidoNota.trim() === '') {
            alert('Escribe algo antes de guardar.')
            return
        }

        const nuevaNota: Notas = {
            id: Date.now().toString(),
            contenido: contenidoNota.trim(),
            tiempo: new Date().toLocaleString()
        }

        setNotasGuardadas(prevNotas => [...prevNotas, nuevaNota])
        setContenidoNota('')
    }

       const manejarEliminarNota = (idEliminar: string) => {
        setNotasGuardadas(prevNotas => prevNotas.filter(nota => nota.id !== idEliminar))
       }
 
 
 
 
 
 
 
 
 
 
    return (
    <div className='flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50'>   

       
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Mis Notas
        </h1>
        <textarea
         className='w-full p-4 border border-gray-300 rounded-lg ' 
        placeholder="escribe"
         value={contenidoNota}
         onChange={manejarCambioNota}
        ></textarea>
        <button 
        className='mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600'
        onClick={manejarGuardarNota}
        >guardar nota</button>

        <div className='mt-8 w-full max-w-2xl'>
            <h2 className='text-2xl font-semibold mb-4 text-gray-800'>notas guardadas:</h2>
            {notasGuardadas.length === 0 ? (
                <p className='text-gray-600'>no hay notas guardadas.</p>
            ) : (
                <ul className='space-y-4'>
                    {notasGuardadas.map(nota => (
                        <li key={nota.id} className='flex bg-white p-4 items-center rounded-lg shadow-md'>
                            <p className='text-gray-800'>{nota.contenido}</p>
                            <span className='ml-3 text-sm text-gray-500'>guardada en: {nota.tiempo}</span>
                            <button onClick={()=>manejarEliminarNota(nota.id)} 
                            className='ms-auto  hover:bg-red-300 rounded p-1 text-red-600'>Eliminar
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>

     
    </div>
  );
}
