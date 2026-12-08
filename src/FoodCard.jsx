import React from 'react'
import ReactDOM from 'react-dom/client'
import './FoodCard.css'

function FoodCard(){
    return(
        <div className='maincart'>
            <div className="card">
                <h4>CUSTOMER FAVOURITES</h4>
                <p>Fresh picks,loved by everyone.</p>
            </div>
            <h1>Popular dishes</h1>
            <div className='Cart'>
            <div className='cart1'>
                <div>
                <img src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
                <div className='subcarts'>
                <div className='subcart'>
                    <h3>Margherita pizza</h3>
                    <h3 className='price'>Rs.259</h3>
                </div>
                <p>Classic cheese & tomato</p>
                <hr />
                <div className='subcart1'>
                    <p>⭐4.5</p>
                    <p>25-30 min</p>
                </div>
                </div>
                </div>
            </div>
            <div className='cart1'>
                <div>
                <img src="https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
                <div className='subcarts'> 
                <div className='subcart'>
                    <h3>Cheese Burger</h3>
                    <h3 className='price'>Rs.150</h3>
                </div>
                <p>Juicy and full of flavor</p>
                <hr />
                <div className='subcart1'>
                    <p>⭐4.2</p>
                    <p>20-25 min</p>
                </div>
                </div>
                </div>
            </div>
            <div className='cart1'>
                <div>
                <img src="https://images.unsplash.com/photo-1644677867331-03f28942e35c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
                <div className='subcarts'>
                    <div className='subcart'>
                    <h3>Chicken Biryani</h3>
                    <h3 className='price'>Rs.299</h3>
                </div>
                <p>Aromatic dum biryani</p>
                <hr />
                <div className='subcart1'>
                    <p>⭐4.5</p>
                    <p>25-30 min</p>
                </div>
                </div>
                </div>
            </div>
            <div className='cart1'>
                <div>
                <img src="https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
                <div className='subcarts'>
                    <div className='subcart'>
                    <h3>Chocolate Brownie</h3>
                    <h3 className='price'>Rs.99</h3>
                </div>
                <p>Rich and fudgy delight</p>
                <hr />
                <div className='subcart1'>
                    <p>⭐4.0</p>
                    <p>10-15 min</p>
                </div>
                </div>
                </div>
            </div>
        </div>
        
        </div>
    )
}
export default FoodCard