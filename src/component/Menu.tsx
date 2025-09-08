import { createContext, useContext, type ReactNode } from "react";

type TMenuContext = {
  theme: "dark" | "light";
};

const MenuContext = createContext<TMenuContext | null>(null);

type TMenuProviderProps = {
  children: ReactNode;
};

export const MenuList = ({ children }: TMenuProviderProps) => {
  return (
    <MenuContext.Provider value={{ theme: "dark" }}>
      <ul>{children}</ul>
    </MenuContext.Provider>
  );
};
export const MenuItem = () => {
  const context = useContext(MenuContext);

  if (!context) {
    throw new Error("MenuItem must be used inside MenuList");
  }

  const { theme } = context;
  console.log(theme);

  return <div className="">Menu Item</div>;
};
