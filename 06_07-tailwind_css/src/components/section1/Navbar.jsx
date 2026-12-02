import React from 'react'
import { CornerDownRight } from 'lucide-react'

const Navbar = () => {
  return (
    <div className='flex justify-between px-18 py-8 items-center ' >
        <button className='bg-black text-white px-5 py-2 rounded-full tracking-widest'>TARGET AUDIENCE</button>

          <h2 className='bg-gray-200 tracking-widest text-sm flex gap-2 rounded-full px-3'><CornerDownRight size={16} />DIGITAL BANKING PLATFORM</h2>
    </div>
  )
}

export default Navbar