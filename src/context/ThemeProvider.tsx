import { useState, type ReactNode } from "react";
import { ThemeContext } from "./theme-context";

type TThemeProviderProps = {
  children: ReactNode;
};

const ThemeProvider = ({ children }: TThemeProviderProps) => {
  const [dark, setDark] = useState(false);

  const values = {
    dark,
    setDark,
  };

  return (
    <ThemeContext.Provider value={values}>{children}</ThemeContext.Provider>
  );
};

export default ThemeProvider;
