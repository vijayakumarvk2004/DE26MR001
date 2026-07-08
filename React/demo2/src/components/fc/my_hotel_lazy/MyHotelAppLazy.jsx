import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './Header'
// import Idly from './Idly'
// import Upma from './Upma'
// import MysoreBajji from './MysoreBajji'
// import Poori from './Poori'
// import Dosa from './Dosa'
// import Chapathi from './Chapathi'
// import Vada from './Vada'

const Idly = lazy(() => import("./Idly"));
const MysoreBajji = lazy(() => import("./MysoreBajji"));
const Poori = lazy(() => import("./Poori"));
const Dosa = lazy(() => import("./Dosa"));
const Chapathi = lazy(() => import("./Chapathi"));
const Vada = lazy(() => import("./Vada"));
const Upma = lazy(()=> import("./Upma"))
const Home = lazy(()=> import("./Home") )
function MyHotelAppLazy() {
  return (
    <div>
        <h3>MyHotel</h3>
        <BrowserRouter>
            <Header/>
            <Suspense fallback="" />
            <Routes>
                <Route path='/' element={<Home></Home>}></Route>
                <Route path='/idly' element={<Idly></Idly>}></Route>
                <Route path='/vada' element={<Vada></Vada>}></Route>
                <Route path='/upma' element={<Upma></Upma>}></Route>
                <Route path='/mysoor-bajji' element={<MysoreBajji></MysoreBajji>}></Route>
                <Route path='/poori' element={<Poori></Poori>}></Route>
                <Route path='/dosa' element={<Dosa></Dosa>}></Route>
                <Route path='/chapathi' element={<Chapathi></Chapathi>}></Route>
            </Routes>
        </BrowserRouter>
    </div>
  )
}

export default MyHotelAppLazy
