
import './App.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard  from './pages/Dashboard'
import Signup from './pages/Signup'
import AddService from './components/AddService'
import {Routes,Route} from 'react-router';


function App() {
  return(
  <>
  <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      
      <Route path='/login' element={<Login/>}/> 
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path="/signup" element={<Signup />} />
      <Route path="/add-service" element={<AddService />} />
    </Routes>
    
    
   
  </>
  )
}

export default App
