import { useState, type ChangeEvent } from "react";

const UseStateForm = () => {
  //   const [name, setName] = useState("");
  //   const [email, setEmail] = useState("");
  const [user, setUser] = useState({
    name: "",
    email: "",
  });

  const handleSubmit = (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(user);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const inputName = e.target.name;
    const value = e.target.value;

    setUser({ ...user, [inputName]: value });
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 text-center">
      <input
        onChange={handleChange}
        className="input mb-3 "
        placeholder="Type here"
        type="text"
        name="name"
        id="name"
      />{" "}
      <br />
      <input
        onChange={handleChange}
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
  );
};

export default UseStateForm;
