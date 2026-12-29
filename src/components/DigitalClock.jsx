import { useState, useEffect } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <h1>{time.toLocaleTimeString()}</h1>;
}

function DigitalClock() {
  const [show, setShow] = useState(true);

  return (
    <div className="card">
      {show && <Clock />}

      <button onClick={() => setShow(!show)}>
        {show ? "Hide Clock" : "Show Clock"}
      </button>
    </div>
  );
}

export default DigitalClock;