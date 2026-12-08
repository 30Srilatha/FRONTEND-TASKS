// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import './index.css'

// let greet=""
// let message=""
// let emoji=""
// let style={}

// let curr_date=new Date(2026,10,6,6,30)
// let time=curr_date.getHours()

// if(time>=5 && time<12){
//   emoji="🌄"
//   greet="Good Morning!"
//   message="A beautiful day is waiting for you. Make it count!"
//   style={
//         background:"linear-gradient(45deg, #E1A81D, #D0534E)",
       
//     }

// }else if(time>=12 && time<17){
//   emoji="☀️"
//   greet="Good Afternoon!"
//   message="Stay focused keep learning and achieve your dreams!"
//   style={
//     background:"linear-gradient(135deg, #86D2F6 0%, #F9F6B2 100%)"
//   }
// }else{
//   emoji="🌙"
//   greet="Good Night!"
//   message="Relax your mind and get ready for fresh tomorrow."
//   style={
//     background:"linear-gradient(180deg, #2d5c6f 0%, #2a4b56 50%, #2c5364 100%)"
//   }

// }

// let date=(curr_date.getDate())
// let month=(curr_date.getMonth())+1
// let year=(curr_date.getFullYear())

// let hour=String(curr_date.getHours())
// let minutes=String(curr_date.getMinutes())

// if(hour.length<2){
//   hour="0"+hour
// }
// if(minutes.length<2){
//   minutes="0"+minutes
// }


// let main=ReactDOM.createRoot(document.getElementById("root"))
// main.render(
//   <>
//   <div className='mainbox'>
//     <h1 className='day'>MY DAY.</h1>
//   <div className='card' style={style}>
//     <p className='heading'>A MESSAGE JUST FOR YOU</p>
//     <p className='emoji'>{emoji}</p>
//     <h1 className='greet'>{greet}</h1>
//     <p className='msg'>{message}</p>
//     <hr className='hr'/>
//     <div className='box'>
//       <div className='date'>
//         <h4>DATE</h4>
//         <h3>{date} / {month} / {year}</h3>
//       </div>
//       <div className='time'>
//         <h4>TIME</h4>
//         <h3>{hour} : {minutes}</h3>
//       </div>

//     </div>
//     <button>MAKE TODAY AMAZING</button>
//   </div>
//   </div>
//   </>
// )




// website=====>


import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App/>
  </React.StrictMode>
)