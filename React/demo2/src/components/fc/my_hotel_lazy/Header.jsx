import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

function Header() {
    const navigate = useNavigate();
  return (
    <header>
        <nav>
            <span className='logo' onClick={()=>navigate('/')}>MyHotel</span>
            <ul>
                <li>
                    <NavLink to="idly">Idly</NavLink>
                </li>
                <li>
                    <NavLink to="vada">Vada</NavLink>
                </li>
                <li>
                    <NavLink to="upma">Upma</NavLink>
                </li>
                <li>
                    <NavLink to="mysoor-bajji">MysoreBajji</NavLink>
                </li>
                <li>
                    <NavLink to="dosa">Dosa</NavLink>
                </li>
                <li>
                    <NavLink to="poori">Poori</NavLink>
                </li>
                <li>
                    <NavLink to="chapathi">Chapathi</NavLink>
                </li>
            </ul>
        </nav>
    </header>
  )
}

export default Header
