import Display from "./components/Display";
import Button from "./components/button";
// import "./App.css";
import Styles from "./App.module.css";
import { useState } from "react";
function App() {
  const [calval, setCalVal] = useState("");
  const onButtonClick = (event) => {
    const value = event.target.innerText;
    if (value === "=") {
      try {
        setCalVal(eval(calval).toString());
      } catch (error) {
        setCalVal("Error");
      }
    } else if (value === "C") {
      setCalVal("");
    } else {
      setCalVal(calval + value);
    }
  };

  return (
    <div className={Styles.calculator}>
      <Display displayValue={calval}></Display>
      <Button onButtonClick = {onButtonClick}></Button>
    </div>
  );
}

export default App;
