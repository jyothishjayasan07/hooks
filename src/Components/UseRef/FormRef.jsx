import React, { useRef, useState } from "react";

const FormRef = () => {

  const namef = useRef();
  const emailref = useRef();
  const [data, setData] = useState({ name: "", email: "" }); 
 
  const handleForm = (e) => {
    e.preventDefault();
    setData({
      name: namef.current.value,
      email: emailref.current.value,
    });
    namef.current.value ="";
    emailref.current.value ="";
  };
  return (
    <div>
      <form action="">
        <input type="text" name="" id="" ref={namef} />
        <br />
        <input type="text" ref={emailref} />
        <br />
        <button onClick={handleForm}>Submit</button>
      </form>
      <h1>name:{data.name}</h1>
      <h1>Email{data.email}</h1>
    </div>
  );
};

export default FormRef;
