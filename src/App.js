// import logo from './logo.svg';
import './App.css';
import Header from './myComponents/Header';
import Showboard from "./myComponents/Showboard"
import Footer from "./myComponents/Footer"
import About from "./myComponents/About"
import Login from './myComponents/Login';
import Dashboard from './myComponents/Dashboard';
// import Taskview from './myComponents/Taskview';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom"
import RecipeDetail from './myComponents/Recipedetail';
import Ecommercedash from './myComponents/Ecommercedash';
import VendorDashboard from './myComponents/VendorDashboard';




function App() {

  return (

    <>
    <Router>
      {/* <Header title1="ROSHANS-WORLD" family={false} title2="UDAYTECHS" />
      <h2 className='text-center my-2'>STRESS ON SYSTEMS MEMORY NOT ON BRAIN</h2>    */}
      <Routes>
        <Route path='/login' element={<Login/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/recipedetail' element={<RecipeDetail/>}/>
        <Route path='/ecommercedash' element={<Ecommercedash/>}/>
        <Route path='/vendordashboard' element={<VendorDashboard/>}/>
        <Route path='/' element={<Showboard/>}/>
        <Route path='/about' element={<About/>}/>
        {/* <Route path='/view' element={<Taskview/>}/> */}
        
      </Routes>
      {/* <Footer /> */}
    </Router>
    </>
  );
}

export default App;
