import { useState } from "react"; 
import Child from "./Child";

function Parent() {
  const [count, setCount] = useState(0);

  function handleParentClick() {
    setCount(count + 1);
  }

  function handleChildClick() {
    console.log("Child clicked");
  }

  return (
    <>
      <h2>Parent Count: {count}</h2>

      <button onClick={handleParentClick}>
        Parent Button
      </button>

      <Child onPress={handleChildClick} />
    </>
  );
}

export default Parent;
