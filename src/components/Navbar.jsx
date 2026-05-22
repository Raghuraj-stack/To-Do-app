import React from 'react'
import "./Navbar.css"
const Navbar = () => {
    return (
        <>
            <nav className='flex justify-between bg-indigo-800 text-white p-2'>
                <span className="font-bold text-xl mx-9">
                    iTask
                </span>
                <ul className='flex gap-8 mx-9'>
                    <li className='cursor-pointer hover:font-bold transition-all duration-100 '>Home</li>
                    <li className='cursor-pointer hover:font-bold transition-all duration-100 '>Your Tasks</li>
                </ul>
            </nav>
        </>
    )
}

export default Navbar
