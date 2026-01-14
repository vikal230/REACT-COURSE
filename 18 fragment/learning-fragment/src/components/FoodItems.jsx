import { useState } from "react";
import Item from "./Item";
const FoodItems = ({ items }) => {
  let [activeItems, setActiveItems] = useState([]);

  let onBuyButton = (item,event) => {
    let newItems = [...activeItems, item];
    
    setActiveItems(newItems);
  };
  return (
    <ul className="list-group">
      {items.map((item, index) => (
        <Item
          key={index}
          foodItem={item}
          bought={activeItems.includes(item)}
          handleBuyButtonClick={(event) => onBuyButton(item, event)}
        ></Item>
      ))}
    </ul>
  );
}

export default FoodItems;

