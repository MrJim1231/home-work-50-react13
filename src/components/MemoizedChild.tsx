import React from "react";

interface Props {
  onClick: () => void;
}

const MemoizedChild: React.FC<Props> = ({ onClick }) => {
  console.log("🔁 Ререндер MemoizedChild");

  return (
    <div className="child-button-block">
      <button className="button" onClick={onClick}>
        Натисни мене (рахує факторіал)
      </button>
    </div>
  );
};

export default React.memo(MemoizedChild);
