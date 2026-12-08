import React from "react";
import ReactDOM from 'react-dom/client'
import './Footer.css'

function Footer(){
    return(

        <div className="foot">
            <div className="foot1">
                <h2>FullStackFoodieHub.</h2>
                <p>Bring happiness to your table one meal at a time.</p>
            </div>
            <div className="foot2">
                <h3>Explore</h3>
                <p>Home . Menu . Offers</p>
            </div>
            <div className="foot2">
                <h3>Contact</h3>
                <p>hello@foodiehub.com</p>
                <p className="num">+91 98745 68527</p>
            </div>
        </div>
    )
}

export default Footer