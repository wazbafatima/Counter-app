import { useState } from 'react'

export const CounterApp = () => {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function reset() {
    if (count > 0) {
      setCount(0);
    }
  }


  function incrementByFive() {
    setCount(count + 5);
  }

  function decrementByFive() {
    if (count - 5 >= 0) {
      setCount(count - 5);
    }
  }

  return (
    <>
      <h1>Count: {count}</h1>

      <button onClick={increment}>+1</button>
      <button onClick={decrement}>-1</button>
    
      <button onClick={incrementByFive}> +5</button>
      <button onClick={decrementByFive}>-5</button>
       
       <br></br>
      <button className="reset" onClick={reset}>Reset</button>
    </>
  )
}
