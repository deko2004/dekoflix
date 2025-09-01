import React from "react";
import Routes from "./Routes";
if (process.env.NODE_ENV === "production") {
  console.log = () => {};
  console.warn = () => {};
  console.error = () => {};
}

function App() {
  return (
    <Routes />
  );
}

export default App;
