import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import FormRef from "./Components/UseRef/FormRef";
import Api from "./Components/API inter/Api";
import Apifetching from "./Components/API inter/Apifetching";
import Scroll from "./Components/UseState/Scroll position/Scoll";
import ShowTyping from "./Components/UseEffect/ShowTyping";
import TodoApp from "./Components/UseReducer/Todo/TodoApp";

function App() {
  return (
    <>
      {/* <Apifetching />
      {/* <Scroll /> */}
         {/* <ShowTyping/>  */}
         <TodoApp/>
    </>
  );
}

export default App;
