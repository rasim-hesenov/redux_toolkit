import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, incremenetByAmount, increment } from '../../features/counter/counterSlice'
import '../../App.css'

function Counter() {
    const count = useSelector(state=>state.counter.value)
    const dispatch = useDispatch()
    const [amount,setAmount] = useState(0)
    

  return (
    <div>
        <h1>{count}</h1>
        <input placeholder='text' value={amount} onChange={(e)=>setAmount(e.target.value)}/>
        <br/>
        <button className='decrementBtn' onClick={()=>dispatch(decrement())}>decrement</button>
        <button className='incrementBtn' onClick={()=>dispatch(increment())}>increment</button>
        <button className='incrementByAmountBtn' onClick={()=>dispatch(incremenetByAmount(amount))} >incrementByAmount</button>
    </div>
  )
}

export default Counter