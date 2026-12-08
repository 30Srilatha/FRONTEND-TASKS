import React from 'react'
import ReactDOM from 'react-dom/client'
import './Navbar.css'
function Navbar(){
    return(

        <div className='box'>     
            <h1>FullStackFoodieHub.</h1>
            <nav>
                <a href="">Home</a>
                <a href="">Menu</a>
                <a href="">Offers</a>
                <a href="">About</a>
            </nav>
            <button>Login</button>
        </div>
    )
}

export default Navbar