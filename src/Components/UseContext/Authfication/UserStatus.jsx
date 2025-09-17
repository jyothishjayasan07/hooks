import React, { useContext } from "react";
import { AuthContext } from "./AuthProvider";


const UserStatus = () => {
  const { isLoggedin } = useContext(AuthContext);

  return <h2>User is {isLoggedin ? "Logged In" : "Logged Out"}</h2>;
};

export default UserStatus;