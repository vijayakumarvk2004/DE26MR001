import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import CounterApp from './components/fc/counterApp/CounterApp'
import TwoCounterApp from './components/fc/hooks/twoCounterApp/TwoCounterApp'
import UseCallbackDemo from './components/fc/hooks/twoCounterApp/useCallbackDemo/UseCallbackDemo'
import UseMemoDemo from './components/fc/hooks/twoCounterApp/useMemoDemo/UseMemoDemo'
import UseReducerDemo from './components/fc/hooks/twoCounterApp/useReducerDemo/useReducerDemo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        {/* <h3>Welcome to working with vite application</h3> */}
        {/* <CounterApp/> */}
        {/* <TwoCounterApp/> */}
        <UseCallbackDemo/>
        {/* <UseMemoDemo/> */}
        {/* <UseReducerDemo/> */}
      </section>
    </>
  )
}

export default App
