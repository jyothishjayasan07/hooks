import React, { useState } from "react";

const FormGrop = () => {
  const [inputs, setInput] = useState({ name: "", age: "", place: "" });
  const handleEvent = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setInput({ ...inputs, [name]: value });
  };
  const buttonClick = () => {
    document.getElementById(
      "display"
    ).innerHTML = `name:${inputs.name} age:${inputs.age} place:${inputs.place} `;
  };

  return (
    <div>
      <form action="" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="">Name : </label>
        <input
          type="text"
          name="name"
          value={inputs.name}
          onChange={handleEvent}
        />
        <br />
        <label htmlFor="">age : </label>
        <input
          type="text"
          name="age"
          value={inputs.age}
          onChange={handleEvent}
        />
        <br />
        <label htmlFor="">place : </label>
        <input
          type="text"
          name="place"
          value={inputs.place}
          onChange={handleEvent}
        />
        <br />
        <button onClick={buttonClick}>Submit</button>
        <div id="display"></div>
      </form>
    </div>
  );
};

export default FormGrop;
