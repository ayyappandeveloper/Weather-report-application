import React from "react";
import { Userinput } from "./Userinput";
import { Weatherreport } from "./Weatherreport";
import { useNavigate, Routes, Route } from "react-router-dom";
import { useState } from "react";

export function Weather() {
  const navigate = useNavigate();
  const [locate, setlocate] = useState("");
  const [isvalue, setvalue] = useState("");

  function handlechange(e) {
    setlocate(e.target.value);
  }

  function handleclick() {
    setvalue(locate);
    navigate("/Weatherreport");
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Userinput
            locate={locate}
            handlechange={handlechange}
            handleclick={handleclick}
          />
        }
      />

      <Route
        path="/Weatherreport"
        element={<Weatherreport isvalue={isvalue} setlocate={setlocate} />}
      />
    </Routes>
  );
}
