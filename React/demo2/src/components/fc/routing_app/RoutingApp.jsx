import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './Header'
import AboutUs from './AboutUs'
import ContactUs from './ContactUs'
import Blogs from './Blogs'
import Operations from './Operations'
import Home from './Home'
import Services from './Services'

function RoutingApp() {
  return (
    <div>
        <BrowserRouter>
            <Header></Header>
            <Routes>
                <Route path="/" element={<Home></Home>}></Route>
                <Route path="/about-us" element={<AboutUs></AboutUs>}></Route>
                <Route path="/operations" element={<Operations></Operations>}></Route>
                <Route path="/services" element={<Services></Services>}></Route>
                <Route path="/blogs" element={<Blogs></Blogs>}></Route>
                <Route path="/contact-us" element={<ContactUs></ContactUs>}></Route>
            </Routes>
        </BrowserRouter>
    </div>
  )
}

export default RoutingApp
