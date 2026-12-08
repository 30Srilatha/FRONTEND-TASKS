import React from 'react'
import './NetflixCard.css'
export default function NetflixCard(movie) {
  return (
    <>   
    <div class="box">
      <img src={movie.url} alt="" />
        <p class="num">{movie.num}</p> 
        <h3 className='name'>{movie.name}</h3>
    </div>
    </>
  )
}
