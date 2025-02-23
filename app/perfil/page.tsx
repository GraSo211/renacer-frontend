import { auth } from '@/auth.config';
import { redirect } from 'next/navigation';

import React from 'react'

export default async function page() {
    const session = await auth();
    console.log(session)
    if(!session?.user){
        redirect("/auth/login")
    }

    const user = JSON.stringify(session.user)
  return (
    <div>perfil xd

        <p> {user}</p>
        <div className='flex flex-col gap-1'>
        <span>{session.user.id}</span>
        <span>{session.user.email}</span>
        <span>{session.user.username}</span>
        <span>{session.user.role}</span>
        </div>


    </div>
    
  )
}
