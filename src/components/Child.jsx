import React from "react";

function Child(props) {
  console.log("Child rendered");

  function handleClick() {
    props.onPress();   // calling parent function
  }

  return (
    <button onClick={handleClick}>
      Child Button
    </button>
  );
}

export default Child;
