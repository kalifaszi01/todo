import React from "react";
import Users from "./components/Users";
import Events from "./components/Events";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Felhasználók és Események kezelése</h1>
      <Users />
      <hr />
      <Events />
    </div>
  );
}

export default App;