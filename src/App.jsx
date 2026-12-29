import "./App.css";

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Newsdisplay from "./components/Newsdisplay";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Home from "./components/Home";
import LoadingBar from "react-top-loading-bar";

const categories = [
  "general",
  "entertainment",
  "health",
  "business",
  "science",
  "sports",
  "technology",
];

const App = () => {
  const apikey = import.meta.env.REACT_APP_API;

  const [progress, setProgress] = useState(0);

  return (
    <div>
      <Router>
        <Navbar />
        <LoadingBar
          color="#f11946"
          progress={progress}
          height={3}
          style={{ position: "absolute" }}
        />
        <Routes>
          <Route path="/" element={<Home />} />
          {categories.map((category) => (
            <Route
              key={category}
              path={`/${category}`}
              element={
                <Newsdisplay
                  key={category}
                  apikey={apikey}
                  category={category}
                  setProgress={setProgress}
                />
              }
            />
          ))}
        </Routes>
      </Router>
    </div>
  );
};

export default App;
