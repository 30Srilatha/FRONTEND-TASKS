// import React from 'react'
// import ReactDom from 'react-dom/client'
// import Navbar from './Navbar'
// import Banner from './Banner'
// import Categories from './Categories'
// import FoodCard from './FoodCard'
// import Offers from './Offers'
// import Footer from './Footer'
// function App(){
//     return (
//         <>
//         <Navbar/>
//         <Banner/>
//         <Categories/>
//         <FoodCard/>
//         <Offers/>
//         <Footer/>
      
//         </>
//     )
// }

// export default App





// import React from 'react'
// import NetflixCard from './cards/NetflixCard'

// let movies=[
//     {url : "assets/movie1.jpeg" ,name :"Brochevarevaru"},
//     {url : "assets/movie2.jpg" ,name :"Virata parvam"},
//     {url : "assets/movie3.webp" ,name :"ENE-Repeat"},
//     {url : "assets/movie4.jpg" ,name :"Aww"},
//     {url : "assets/movie5.jpg" ,name :"Irumudi"},
//     {url : "assets/movie6.jpg" ,name :"DC"},
//     {url : "assets/movie7.jpeg" ,name :"Bethlehem Kudumba Unit"},
//     {url : "assets/movie8.jpeg" ,name :"Guntur Karam"},
//     {url : "assets/movie9.jpeg" ,name :"Major"},
//     {url : "assets/movie10.webp" ,name :"OM"}



// ]


// export default function App() {
//   return (
//     <div>
//         <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center"}}>
//         {movies.map((cv,i)=>{
//             return <NetflixCard url={cv.url}
//              num={i+1}
//             name={cv.name}/>
//         })}
//      </div>
//     </div>
//   )
// }




import React, { Component } from 'react'
import StateTask from './state/StateTask'

export default class App extends Component {
  render() {
    return (
      <div>
        <StateTask/>
      </div>
    )
  }
}
