import React from 'react'
import { Button } from '../ui/button'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className='py-4 px-4 z-50'>
        <div className='flex justify-between max-w-6xl mx-auto items-center'>
            <div>
                <span className='font-bold text-2xl text-white'>
                    Tabioo
                </span>
            </div>

            <div>
                <div>
                    <Button variant={'outline'} className='rounded-full px-6' asChild>
                        <Link href={'/'}>
                            Sign in
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    </nav>
  )
}

export default Navbar