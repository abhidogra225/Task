import React from "react";
import { useDispatch } from "react-redux";
import { setValue } from "../redux/inputSlice";

export default function ComponentB() {
  const dispatch = useDispatch();

  const handleChange = (e) => {
    dispatch(setValue(e.target.value));
  };

  return (
    <div className="component-box">
      <h3>Enter Text</h3>
      <input
        type="text"
        placeholder="Type something..."
        onChange={handleChange}
        className="input-field"
      />
    </div>
  );
}
