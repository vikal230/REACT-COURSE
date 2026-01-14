import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "./redux/features/counterSlice";

const App = () => {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);

  return (
    <div>
      <h1>{count}</h1>

      <button
        onClick={() => {
          dispatch(increment());
        }}
     className="bg-amber-900"
     >
        increment
      </button>
      <button onClick={() => {
          dispatch(decrement());
        }} className="bg-red-900">decrement</button>
    </div>
  );
};

export default App;
