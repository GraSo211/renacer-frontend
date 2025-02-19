import Link from 'next/link'
import React from 'react'
import { IoCartOutline } from 'react-icons/io5'

export default function page() {
  return (
    <main className='flex justify-center items-center '>
        <IoCartOutline size={80} className='mx-5'></IoCartOutline>
        <div className='flex flex-col items-center' >
            <h1 className='text-xl font-semibold'>Tu Carrito Esta Vacio :(</h1>

            <Link href={"/"} className='text-blue-500 mt-2 text-4xl'>Regresar</Link>
        </div>
    </main>
  )
}
