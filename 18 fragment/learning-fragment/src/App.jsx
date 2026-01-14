import FoodItems from "./components/FoodItems";
import ErrorMsg from "./components/ErrorMsg";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Container from "./components/container";
import FoodInput from "./components/FoodInput";
import { use, useState } from "react";
function App() {
  //short-circuit operator
  // let textStateArr = useState("Food Items Entred By User");
  // let textToShow = textStateArr[0];
  // let setTextState = textStateArr[1];
  let [foodItems, setFoodItems] = useState(["Fruits", "Vegetables", "Nuts"]);
  // console.log(`Current value of textState:${textToShow}`);
  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      let newFoodItem = event.target.value;
      event.target.value = "";
      let newItems = [...foodItems, newFoodItem];
      setFoodItems(newItems);
      // console.log(`New foosd item entered: ${newFoodItem}`);
    }
  };
  return (
    <>
      <Container>
        <h1 className="food-heading">Healty Foods</h1>
        {/* {emptyMessage} */}
        <FoodInput handleKeyDown={onKeyDown}></FoodInput>
        <ErrorMsg items={foodItems}></ErrorMsg>
        {/* <p>{textToShow}</p> */}
        <FoodItems items={foodItems}></FoodItems>
      </Container>
      {/* <Container>
       <p>Above is the list of healthy foods that are good for your health and well being</p>
    </Container> */}
    </>
  );
}

export default App;
