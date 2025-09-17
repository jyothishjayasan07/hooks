import React, { useReducer } from "react";
import reducer from "./ReducerFun";
const initialState = { value: 0 ,count:0};

const ReducerCounter = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const increment = () => {
    dispatch({
        type: "increment"
    });
  };
  const decrement = () => {
    dispatch({
        type: "decrement"
    });
  };

  return (
    <>
      <div style={{ background: state.color, width: "330px",height:"500px",borderRadius:"50px" }}>
        <h1>{state.value}</h1>
        <h1>No:of count:{state.count}</h1>
      </div>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={() => dispatch({type: "yellow"})}>Yellow</button>
      <button onClick={() => dispatch({type: "blue"})}>Blue</button>
    </>
  );
};

export default ReducerCounter;
