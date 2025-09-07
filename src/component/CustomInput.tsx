import { forwardRef } from "react";

type TCustomProps = {
  className: string;
};

const CustomInput = forwardRef<HTMLInputElement, TCustomProps>(
  ({ className }, inputRef) => {
    return (
      <input
        ref={inputRef}
        className={className}
        placeholder="Type here"
        type="text"
        name="name"
        id="name"
      />
    );
  }
);

export default CustomInput;
