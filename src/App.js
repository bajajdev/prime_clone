import React from 'react'
import {BrowserRouter as Router,Routes,Route,} from "react-router-dom";
import Navbar from './Componnets/Navbar';
import Home from './Componnets/Home';
import Shows from './Componnets/Shows';
import Movies from './Componnets/Movies';
import Sign from './Componnets/Sign';
import './App.css'

function App() {
  return (
    <div>
    <Router>
      <div>
        <Navbar/>
        <Routes>
          <Route  path="/" element={<Home/>}/>
          <Route  path="/" element={<Home/>}/>
          <Route  path="/movies" element={<Movies/>}/>
          <Route  path="/shows" element={<Shows/>}/>
          <Route  path="/" element={<Sign/>}/>
        </Routes>
      </div>
    </Router>
    <br/>
    </div>
    
  )
}

export default App


/* 1 install react router dom
2 set up router
3 define routes
4 componnets for routes
5 link between pages
*/