import { useContext } from "react";
import { ThemeContext } from "../contextApi/ThemeContext";

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    // Return a default value to prevent crashes if used outside provider, 
    // but ideally should be wrapped in ThemeProvider
    return { theme: "light", toggleTheme: () => {} };
  }
  return context;
};
