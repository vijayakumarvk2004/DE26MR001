import React from 'react'
import { NavLink } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header>
        <nav>
            <ul>
                <li>
                    <NavLink to="/">Home</NavLink>
                </li>
                <li>
                    <NavLink to="about-us">AboutUs</NavLink>
                </li>
                <li>
                    <NavLink to="operations">Operations</NavLink>
                </li>
                <li>
                    <NavLink to="services">Services</NavLink>
                </li>
                <li>
                    <NavLink to="blogs">Blogs</NavLink>
                </li>
                <li>
                    <NavLink to="contact-us">ContactUs</NavLink>
                </li>
            </ul>
        </nav>
    </header>
  )
}

export default Header
