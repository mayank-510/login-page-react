import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Edit from "./Component/Todo/Edit";
import Details from "./Component/Todo/Details";
import ContextProvider from "./Component/Todo/context/ContextProvider";
import Signup from "./Component/Login/Signup"; // import correctly

function App() {
  return (
    <ContextProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Signup />} />        {/* Login/Signup page */}
          <Route path="/edit/:id" element={<Edit />} />
          <Route path="/details/:id" element={<Details />} />
        </Routes>
      </Router>
    </ContextProvider>
  );
}

export default App;
