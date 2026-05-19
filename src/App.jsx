

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Login setUser={setUser} />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard user={user} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;