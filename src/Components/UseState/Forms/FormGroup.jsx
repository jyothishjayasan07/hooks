import React, { useState } from "react";


const FormGroup2 = () => {
  const [inputs, setInput] = useState({
    name: "",
    age: "",
    place: "",
    martial: false,
  });
  const [submited, submitingData]=useState([]);
  const handleForm = (e) => {
    const name = e.target.name;
    const value =e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setInput({ ...inputs, [name]: value });
  };

  const handleSumbit = () => {
    const newEntry={...inputs,id:Date.now()}
    submitingData([...submited, newEntry]);
    setInput({ name: "", age: "", place: "", martial: "" });
  };

  return (
    <div>
      <form action="">
        <label htmlFor="" value>
          Name
        </label>
        <input
          type="text"
          name="name"
          value={inputs.name}
          onChange={handleForm}
        />
        <label htmlFor="" value="">
          Age
        </label>
        <input
          type="number"
          name="age"
          value={inputs.age}
          id=""
          onChange={handleForm}
        />
        <label htmlFor="">Place</label>
        <input
          type="text "
          name="place"
          value={inputs.place}
          onChange={handleForm}
        />
        <label htmlFor="">martial status</label>
        <input
          type="checkbox"
          name="martial"
          checked={inputs.martial}
          onChange={handleForm}
        />
      </form>
      <button onClick={handleSumbit}>Sumbit</button>
      <table id="displayForm" border={1} >
        <thead>
          <tr>
            <th>Name</th>
            <th>place</th>
            <th>Age</th>
            <th>martial status</th>
          </tr>
        </thead>
        {submited.map((input) => (
          <tbody>
            <tr key={input.id}>
              <td>{input.name}</td>
              <td>{input.age}</td>
              <td>{input.place}</td>
              <td>{input.martial ? "married" : "single"}</td>
            </tr>
          </tbody>
        ))}
      </table>
    </div>
  );
};

export default FormGroup2;
