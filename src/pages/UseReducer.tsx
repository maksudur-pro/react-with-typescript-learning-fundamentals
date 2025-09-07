import { useReducer, type ChangeEvent } from "react";

// const initialState = { count: 0 };

// const reducer = (currentState, action) => {
//   switch (action.type) {
//     case "increment":
//       return { count: currentState.count + 1 };
//     case "decrement":
//       return { count: currentState.count - 1 };
//     case "reset":
//       return { count: 0 };
//     case "incrementBySetAmount":
//       return { count: currentState.count + action.payload };
//     default:
//       return currentState;
//   }
// };

type TAction = {
  type: string;
  payload: string;
};

type TState = {
  name: string;
  email: string;
};

const initialState: TState = { name: "", email: "" };

const reducer = (currentState: typeof initialState, action: TAction) => {
  switch (action.type) {
    case "addName":
      return { ...currentState, name: action.payload };
    case "addEmail":
      return { ...currentState, email: action.payload };

    default:
      return currentState;
  }
};

const UseReducer = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleSubmit = (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(state);
  };

  return (
    <div className="my-6 text-center">
      {/* <h1 className="text-4xl my-4">{state?.count}</h1>
      <button
        onClick={() => dispatch({ type: "increment" })}
        className="btn btn-primary mr-4">
        increment
      </button>
      <button
        onClick={() => dispatch({ type: "incrementBySetAmount", payload: 3 })}
        className="btn btn-primary mr-4">
        increment by 3
      </button>
      <button
        onClick={() => dispatch({ type: "decrement" })}
        className="btn btn-secondary">
        decrement
      </button>
      <button
        onClick={() => dispatch({ type: "reset" })}
        className="btn btn-warning ml-4">
        reset
      </button> */}
      <form onSubmit={handleSubmit} className="p-4 text-center">
        <input
          onChange={(e) =>
            dispatch({ type: "addName", payload: e.target.value })
          }
          className="input mb-3 "
          placeholder="Type here"
          type="text"
          name="name"
          id="name"
        />{" "}
        <br />
        <input
          onChange={(e) =>
            dispatch({ type: "addEmail", payload: e.target.value })
          }
          className="input"
          placeholder="Type here"
          type="email"
          name="email"
          id="email"
        />{" "}
        <br />
        <button type="submit" className="btn mt-6">
          Submit
        </button>
      </form>
    </div>
  );
};

export default UseReducer;
