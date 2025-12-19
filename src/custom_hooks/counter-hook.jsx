import { useEffect, useRef, useState } from "react";

function CounterHook() {
  const intervalRef = useRef(null);
  const [randNum, setRandNum] = useState(0);

  const startCounter = () => {
    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        const num = Math.floor(Math.random() * 100);
        setRandNum(num);
      }, 1000);
    }
  };

  const stopCounter = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  // Parte subito al mount
  useEffect(() => {
    startCounter(); // avvia contatore appena caricato
    
    
  }, []);

  return (
    <div>
      <h1>Custom hook</h1>
      <p>Value is {randNum}</p>
      <button onClick={stopCounter}>Blocca</button>
      <button onClick={startCounter}>Riprendi</button>
    </div>
  );
}

export default CounterHook;
