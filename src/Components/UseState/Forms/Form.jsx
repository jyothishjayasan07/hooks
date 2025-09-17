import React, { useState } from "react";

const Form = () => {
  const [inputs, setInput] = useState("");
  const buttonClick = () => {
    document.getElementById("dis").innerHTML = `name is ${inputs}`;
  };

  return (
    <>
      <form action="" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="">Name: </label>
        <input
          type="text"
          value={inputs}
          onChange={(event) => setInput(event.target.value)}
        />
        <br />
        <br />
        <button onClick={buttonClick}>Sumbit</button>
        <h1 id="dis"></h1>
      </form>
    </>
  );
};

export default Form;
