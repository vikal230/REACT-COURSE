import Styles from "./button.module.css";
let buttonName = [
  "C",
  "1",
  "2",
  "+",
  "3",
  "4",
  "-",
  "5",
  "6",
  "*",
  "7",
  "8",
  "/",
  "=",
  "9",
  "0",
  ".",
];
const Button = ({onButtonClick}) => {
  return (
    <div className={Styles.buttonContainer}>
      {buttonName.map((buttonName) => (
        <button
          key={buttonName}
          className={Styles.button}
          onClick={onButtonClick}
        >
          {buttonName}
        </button>
      ))}
      {/* <button className={Styles.button}>C</button>
        <button className={Styles.button}>1</button>
        <button className={Styles.button}>2</button>
        <button className={Styles.button}>+</button> */}
    </div>
  );
};
export default Button;
