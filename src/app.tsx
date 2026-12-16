import { useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Home } from "./pages/home";
import { Poem } from "./pages/poem";
import { Top } from "./parts/top";
import { Intro } from "./parts/intro";

export function App() {
  const [seen, setSeen] = useState(() => sessionStorage.getItem("seen") === "1");
  const place = useLocation();

  function done() {
    sessionStorage.setItem("seen", "1");
    setSeen(true);
  }

  return (
    <div className="app">
      {!seen && <Intro done={done} />}
      <Top />
      <main className="main" key={place.key}>
        <Routes location={place}>
          <Route path="/" element={<Home />} />
          <Route path="/poem/:id" element={<Poem />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <footer className="foot">
        <p>pusakarya</p>
      </footer>
    </div>
  );
}
