import React from "react";

interface Props {
  num: number;
  result: number;
}

const HeavyComputation: React.FC<Props> = ({ num, result }) => {
  return (
    <div className="computation-block">
      <p>
        Факторіал числа <strong>{num}</strong> дорівнює:
      </p>
      <p className="result">{result}</p>
    </div>
  );
};

export default HeavyComputation;
