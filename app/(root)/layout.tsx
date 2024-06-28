import React from 'react'
import Navbar from '@/components/shared/Navbar'
import Footer from '@/components/shared/Footer'

const layout = ({children}:{children: React.ReactNode}) => {
  return (
    <main className='relative'>
        <Navbar/>
        <main className='min-h-screen -z-10'>
        {children}
        </main>
        <Footer/>
    </main>
  )
}

export default layout