'use client'

import { decrement, increment, incrementByAmount } from './features/counter/counterSlice'
import { useAppSelector, useAppDispatch } from './hook'

export default function Counter() {

 
    const count = useAppSelector((state) => state.counter.value)
    const dispatch = useAppDispatch()
  

  return (
    <div>
       <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(incrementByAmount(5))}>Increment by 5</button>
    </div>
    </div>
    
  )
}