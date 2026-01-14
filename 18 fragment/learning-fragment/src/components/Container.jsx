import Styles from "./Container.module.css";
const Container = (props) => {
return <div className={Styles.Container}>{props.children}</div>
};
export default Container;