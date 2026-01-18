import { useState } from 'react'
import {BrowserRouter as Router,Route,Routes} from "react-router-dom"
import Home from './Pages/Home'
import Layout from './Layout/Layout'
import Login from './Pages/Login'
import Register from './Pages/Register'
import AdminLayout from './AdminPanel/AdminLayout'
import ProductEntry from './AdminPanel/ProductEntry'
import Dashboard from './AdminPanel/Dasboard'
import ProductList from './AdminPanel/ProductList'
import ClothingEntry from './AdminPanel/ClothingEntry'
import Protectedroute from './component/Protectedroute'
import ProductDisplay from './Pages/ProductDisplay'
function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <Routes>
        <Route path='/login' element={<Login/>}/>
        <Route path='/electronics' element={<ProductDisplay/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/layout' element={<Layout/>}/>
        <Route path='/home' element={  <Protectedroute> <Home/> </Protectedroute>} />
        <Route path='/' element={  <Protectedroute> <Home/> </Protectedroute>} />


        {/* admin Layout */}
        <Route path='/Dashboard' element={<Dashboard/>} />
        <Route path='/productentry' element={<ProductEntry/>} />
        <Route path='/productlist' element={<ProductList/>} />
        <Route path='/clothingEntry' element={<ClothingEntry/>} />
            {/* admin Layout finish */}

      </Routes>
    </Router>

  )
}

export default App
