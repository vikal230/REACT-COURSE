import Display from "./components/Display";
import Button from "./components/button";
// import "./App.css";
import Styles from "./App.module.css";
function App() {
  return (
    <div className={Styles.calculator}>
      <Display></Display>
      <Button></Button>
    </div>
  );
}

export default App;
