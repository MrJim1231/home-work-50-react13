import React, { useCallback, useState } from "react";
import HeavyComputation from "./components/HeavyComputation";
import MemoizedChild from "./components/MemoizedChild";

const App: React.FC = () => {
  const [count, setCount] = useState(0);
  const [result, setResult] = useState<number | null>(null);

  const increment = () => setCount((c) => c + 1);

  const memoizedCallback = useCallback(() => {
    console.log("✅ Обчислення факторіалу...");
    let res = 1;
    for (let i = 1; i <= count; i++) {
      for (let j = 0; j < 1000000; j++) {}
      res *= i;
    }
    setResult(res);
  }, [count]);

  return (
    <div className="container">
      <h1 className="title">Демонстрація мемоізації в React</h1>

      <div className="counter-block">
        <p className="counter-label">Лічильник: {count}</p>
        <button className="button" onClick={increment}>
          Збільшити лічильник
        </button>
      </div>

      <hr className="divider" />

      {result !== null && (
        <div className="result-block">
          <HeavyComputation num={count} result={result} />
        </div>
      )}

      <hr className="divider" />

      <MemoizedChild onClick={memoizedCallback} />
    </div>
  );
};

export default App;
