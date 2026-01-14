import styles from "./Item.module.css";
const Item = ({ foodItem,bought, handleBuyButtonClick}) => {
  // const handleBuyButtonClick = (event) => {
  //   console.log(event);
  //   console.log(`${foodItem} buy button clicked.`);
  // };
  return (
    <li className={`${styles["kg-item"]} list-group-item ${bought && 'active'}`}>
      <span className={styles["kg-span"]}>{foodItem}</span>
      <button
        className={styles.button}
        onClick={handleBuyButtonClick}
      >
        Buy
      </button>
    </li>
  );
};
export default Item;
