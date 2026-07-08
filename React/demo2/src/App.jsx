import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/home/Home'
import Parent from './components/props/Welcome/Parent'
import ParentCounter from './components/props/Counter/ParentCounter'
import TogglerParent from './components/props/Toggler/TogglerParent'
import TodoList from './components/todoList/TodoList'
import Light from './components/light/Light'
import Fetch from './components/fetch/Fetch'
// import ChildToParentParent from './components/childToParent/ChildToParentParent'
import WeatherAppFC from './components/WeatherAppFC/WeatherAppFC'
import EcommerceApp from './components/EcommerceApp/EcommerceApp'
import EmployeeFormList from './components/employeeFormList/EmployeeFormList'
import EmployeeFormListCC from './classComponents/employeeFormList/employeeFormListCC'
import EmployeeFormListFCV2 from './components/employeeFormList/EmployeeFormListFCV2'
import EmployeeFormListFCV3 from './components/employeeFormList/employeeFormListFCV3/EmployeeFormListFCV3'
import EmployeesOperationsFormIkFC from './components/employeeOperationsFormik/EmployeeOperationsFormik'
import EmployeeFormListFCV4 from './components/employeeFormList/employeeFormListFCV4/EmployeeFormListFCV4'
import EmployeeFormListFCV5 from './components/employeeFormList/employeeFormListFCV5/EmployeeFormListFCV5'
import RoutingApp from './components/routing_app/RoutingApp'
import MyHotelAppLazy from './components/my_hotel_lazy/MyHotelAppLazy'
import DialogDemo from '../../demo/src/components/fc/dialogDemo/DialogDemo'
import EmployeeFormListFCV6 from './components/employeeFormList/employeeFormListFCV6/EmployeeFormListFCV6'
import CounterReduxDemoFC from './components/reactRedux/CounterReduxDemoFC'

export default function App() {
  const [count, setCount] = useState([1,2,3,4,5])
  return (
    <>
      {/* <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>} />
        </Routes>
      </BrowserRouter>
      {
        count.map((ele,ind)=>(
          <h1 key={ind}>{ele}</h1>
        ))
      } */}
      {/* <Parent/> */}
      {/* <ParentCounter/> */}
      {/* <TogglerParent/> */}
      {/* <TodoList/> */}
      {/* <Light/> */}
      {/* <Fetch/> */}
      {/* <ChildToParentParent/> */}
      {/* <WeatherAppFC/> */}
      {/* <EcommerceApp/> */}
      {/* <EmployeeFormList/> */}
      {/* <EmployeeFormListCC/> */}
      {/* <EmployeeFormListFCV2/> */}
      {/* <EmployeeFormListFCV3/> */}
      {/* <EmployeesOperationsFormIkFC/> */}
      {/* <EmployeeFormListFCV4/> */}
      {/* <EmployeeFormListFCV5/> */}
      {/* <RoutingApp/> */}
      {/* <MyHotelAppLazy/> */}
      {/* <DialogDemo/> */}
      <EmployeeFormListFCV6/>
      {/* <CounterReduxDemoFC/> */}
    </>
  )
}