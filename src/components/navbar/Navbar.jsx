import React from 'react'
import "./navbar.css"
import { Link } from 'react-router-dom'
import { FaBars } from "react-icons/fa6";


const Navbar = () => {
  return (
    <>
    <div className="container">
        <div className="main_row pt-9 flex items-center justify-between">
          <div className='flex items-center gap-[119px]'>
              <div className="logo_col">
                <Link to="/"><img src="/logo.png" alt="main_logo" /></Link>
            </div>
            <div className="menu">
                <ul className='font-inter flex gap-[30px]  text-[16px]'>
                    <li><Link to="#">About</Link></li>
                    <li><Link to="#">Project</Link></li>
                    <li><Link to="#">Blog</Link></li>
                    <li><Link to="#">Pricing</Link></li>
                    <li><Link to="#">Studio</Link></li>
                    <li><Link to="#">Contact</Link></li>
                </ul>
            </div>

          </div>
          <div>
            <span><FaBars className='text-red-400' /></span>
          </div>
        </div>
    </div>

      
    </>
  )
}

export default Navbar
