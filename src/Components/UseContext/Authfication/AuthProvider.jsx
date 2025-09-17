import React, { Children, useState } from "react";
import { createContext } from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [isLoggedin, setIsloggedin] = useState(false);

  const login = () => setIsloggedin(true);
  const logout = () => setIsloggedin(false);
  return (
    <div>
      <AuthContext.Provider value={{ login, logout, isLoggedin}}>
        {children}
      </AuthContext.Provider>
    </div>
  );
};

export default AuthProvider;
