import { useEffect, useState } from "react";

const UseEffect = () => {
  const [hidden, setHidden] = useState(true);
  const [user, setUser] = useState({ name: "", email: "" });
  console.log(user);
  useEffect(() => {
    console.log("render");
  }, [user.name, user.email]);

  return (
    <div className="p-8 text-4xl text-center">
      <div className="">
        <input
          onBlur={(e) => setUser({ ...user, name: e.target.value })}
          className="input mb-3 "
          placeholder="Type here"
          type="text"
          name="name"
          id="name"
        />{" "}
        <br />
        <input
          onBlur={(e) => setUser({ ...user, email: e.target.value })}
          className="input"
          placeholder="Type here"
          type="email"
          name="email"
          id="email"
        />{" "}
      </div>
      <br />
      <button
        onClick={() => setHidden((prev) => !prev)}
        className="btn btn-primary mb-8">
        {hidden ? "show" : "hide"}
      </button>
      {/* {!hidden && <Counter />} */}
      {!hidden && <Todo />}
    </div>
  );
};

// const Counter = () => {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     const intervalId = setInterval(() => {
//       setCount((prev) => prev + 1);
//     }, 1000);

//     return () => {
//       clearInterval(intervalId);
//     };
//   }, []);

//   return <h1 className="p-8 border border-amber-400">{count}</h1>;
// };

const Todo = () => {
  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    fetch("https://jsonplaceholder.typicode.com/todos/1", { signal })
      .then((res) => res.json())
      .then((data) => alert(data.title));

    return () => {
      controller.abort();
    };
  }, []);

  return <div className="p-10 border border-amber-900">Todo</div>;
};

export default UseEffect;
