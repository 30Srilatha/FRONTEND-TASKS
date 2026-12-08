import React from 'react'
import ReactDOM from 'react-dom/client'
import './Banner.css'
function Banner(){
    return(
        <>
        <div className='main2'>
            <div className='submain2'>
                <p>GOOD FOOD GOOD MOOD</p>
                <h1>Delicious food delivered to your door!</h1>
                <p>Discover your favourite meals from the best restuarants around you.</p>
                <div>
                <input type="text" placeholder=' &nbsp; Search your favourite food'/>
                <button>Search</button>
                
                </div>
            </div>
            <div>
                <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1153&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
            </div>
        </div>
    </>
    )
}
export default Banner