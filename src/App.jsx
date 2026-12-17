// 폰트어썸
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import {  } from "@fortawesome/free-solid-svg-icons";
import {
  faCircleXmark,
  faShareFromSquare,
} from "@fortawesome/free-regular-svg-icons";

import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Home from "./com/Home";
import Apply from "./com/Apply";
import Grade from "./com/Grade";
import Info from "./com/Info";

import Gnb from "./com/Gnb";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/apply" element={<Apply />}></Route>
        <Route path="/grade" element={<Grade />}></Route>
        <Route path="/info" element={<Info />}></Route>
      </Routes>
      <Gnb />
    </>
  );
}

export default App;
