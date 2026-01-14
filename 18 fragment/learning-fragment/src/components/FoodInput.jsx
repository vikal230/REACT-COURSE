import Styles from "./FoodInput.module.css";
const FoodInput = ({handleKeyDown}) => {
  return(
    <input className={Styles.FoodInput} type="text" placeholder="Enter Food Item Here" 
    onKeyDown={handleKeyDown}
    />
  )
};
export default FoodInput;