import ClockHeading from "./components/ClockHeading";
import ClockSlogan from "./components/ClockSlogan";
import CurrentTime from "./components/CurrentTime";

const App = () => {
  console.log('app component painted')
  return <center>
    <ClockHeading/>
     <ClockSlogan/>
    <CurrentTime/>
  </center>

}

export default App;
