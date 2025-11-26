import "./App.css";
import React from "react";

import { Weather } from "./components/Weather";
import { BrowserRouter } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Weather />
    </BrowserRouter>
  );
}

export default App;
