import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <div className="card">
      <h1>{count}</h1>

      <button onClick={() => setCount(Math.max(0, count - step))}>
        Decrease
      </button>

      <button onClick={() => setCount(0)}>Reset</button>

      <button onClick={() => setCount(count + step)}>
        Increase
      </button>

      <p>Step: {step}</p>
      <button onClick={() => setStep(1)}>1</button>
      <button onClick={() => setStep(5)}>5</button>
    </div>
  );
}

export default Counter;