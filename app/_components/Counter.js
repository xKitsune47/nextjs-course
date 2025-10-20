"use client";

import React, { useState } from "react";

const Counter = ({ users }) => {
  const [counter, setCounter] = useState(users?.length || 0);

  return (
    <button onClick={() => setCounter(counter + 1)}>Counter {counter}</button>
  );
};

export default Counter;
