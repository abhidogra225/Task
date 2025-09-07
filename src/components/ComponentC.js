import React from "react";
import { useSelector } from "react-redux";

export default function ComponentC() {
  const value = useSelector((state) => state.input.value);

  return (
    <div className="component-box">
      <h3>Display Text</h3>
      <p className="display-text">
        {value ? value : "Nothing typed yet..."}
      </p>
    </div>
  );
}
