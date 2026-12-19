
import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './App.css';
import Navbar from './component/Navbar';
import Home from './pages/Home';


const App = () => {
  return (
    <>
      <Navbar/>
      <Home/>
     
    </>
  )
}

export default App
