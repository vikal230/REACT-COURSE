import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/header";
import DisplayCounter from "./components/DisplayCounter";
import Container from "./components/Container";
import Controls from "./components/Controls";
import { useSelector } from "react-redux";
import PrivacyMsg from "./components/PrivacyMsg";

function App() {
  const privacy = useSelector(store => store.privacy)
  return (
    <>
      <center className="px-4 my-5 py-5 text-center">
        <Container>
          <Header> </Header>
          <div className="col-lg-6 mx-auto">
            {privacy ? <PrivacyMsg/> : <DisplayCounter />}
            <Controls></Controls>
          </div>
        </Container>
      </center>
    </>
  );
}

export default App;
