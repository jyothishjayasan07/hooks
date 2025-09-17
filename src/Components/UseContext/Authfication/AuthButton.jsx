import React, { useContext } from "react";
import { AuthContext } from "./AuthProvider";

const AuthButton = () => {
  const { isLoggedin, login, logout } = useContext(AuthContext);
  return (
    <div>
      {isLoggedin ? (
        <button onClick={logout}>Login</button>
      ) : (
        <button onClick={login}>LogOut</button>
      )}
    </div>
  );
};

export default AuthButton;
