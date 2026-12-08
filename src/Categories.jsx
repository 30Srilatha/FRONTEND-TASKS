import React from 'react'
import ReactDOM from 'react-dom/client'
import './Categories.css'

function Categories(){
    return (
        <div className='main3'>
            <div className='submain3'>
                <h5>EXPLORE</h5>
                <p>Something delicious for every craving</p>
            </div>
            <h1 >Browser by category</h1>
            <div className='submain4'>
                <div className='submain5'>
                    <img src="https://plus.unsplash.com/premium_vector-1730515692314-ba66a6869cc2?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
                    <p>Pizza</p>
                </div>
                <div  className='submain5'>
                    <img src="https://plus.unsplash.com/premium_vector-1733385680669-f8691d09ad22?q=80&w=1098&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
                    <p>Burgers</p>
                </div>
                <div  className='submain5'>
                    <img src="https://plus.unsplash.com/premium_vector-1737134457932-d01da9f75ff6?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
                    <p>Biryani</p>
                </div>
                <div  className='submain5'>
                    <img src="https://plus.unsplash.com/premium_vector-1755725509741-c137e1a44445?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
                    <p>Desserts</p>
                </div>
            </div>
        </div>
    )
}
export default Categories