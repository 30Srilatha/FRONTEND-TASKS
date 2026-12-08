import React, { Component } from 'react'
import './StateTask.css'
export default class StateTask extends Component {
    constructor(props){
        super(props)
        this.state={
            count:0,
        }
    }
  render() {
    return (
      <div>
        <div className='mainbox'>
          
        <div className='box'>
          <h2>Counter Application</h2>
        <h1>count : <span className='num'> {this.state.count} </span></h1>
        <div className='button1'>
        <button className='but1' onClick={()=>{
           this.setState({count:this.state.count+1})
        }}>Increment ⬆</button>

        
        <button onClick={()=>{
            if(this.state.count>0){
                this.setState({count:this.state.count-1})
            }
        }}>Decrement ⬇</button>
        </div>

        <button onClick={()=>{
            this.setState({count:0})
        }}>Reset </button>
      </div>
      </div>
      </div>
    )
  }
}
