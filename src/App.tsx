import { lazy } from "react"
import { Route, Routes } from "react-router-dom"


const Home = lazy(()=> import("./pages/Home"))
const Header = lazy(()=> import("./components/Header"))

function App() {
  return (
    <div>
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
      </Routes>
    </div>
  )
}

export default App
