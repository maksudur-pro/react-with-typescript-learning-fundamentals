import { useEffect, useRef } from "react";
import CustomInput from "../component/CustomInput";

const UseRef = () => {
  const myRef = useRef<HTMLInputElement | null>(null);
  console.log(myRef);

  useEffect(() => {
    myRef.current?.focus();
  }, []);

  // ChangeEvent<HTMLFormElement> or React.FormEvent
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(myRef);
  };

  return (
    <div className="mt-10 text-center text-9xl">
      <h1>USE REF</h1>
      <form onSubmit={handleSubmit}>
        <CustomInput
          ref={myRef}
          className="input mr-3 border border-amber-400"
        />

        <button type="submit" className="btn">
          submit
        </button>
      </form>
    </div>
  );
};

export default UseRef;
