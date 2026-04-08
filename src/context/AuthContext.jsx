import { createContext, useState } from "react";

export let Auth = createContext();

export let ContextProvider = ({ children }) => {
  const [toggle, setToggle] = useState(false);
  const [registerUser, setRegisterUser] = useState(
    JSON.parse(localStorage.getItem("reg users")) || [],
  );
  return (
    <Auth.Provider value={{ toggle, setToggle, registerUser, setRegisterUser }}>
      {children}
    </Auth.Provider>
  );
};
