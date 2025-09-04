import type { Dispatch } from "react";

type TCounter = {
  counter: number;
  setCounter: Dispatch<React.SetStateAction<number>>;
};

const UseStateExample = ({ counter, setCounter }: TCounter) => {
  return (
    <div className="text-center my-6">
      <h1 className="text-3xl mb-6">{counter}</h1>
      <button
        className="btn btn-primary"
        onClick={() => setCounter(counter + 1)}>
        Increment
      </button>
    </div>
  );
};

export default UseStateExample;
