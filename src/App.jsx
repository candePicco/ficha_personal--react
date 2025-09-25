import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Tarjeta from "./pages/Tarjeta";
import Lista from "./pages/Lista";
import { Menubar } from "primereact/menubar";

export default function App() {
  const items = [
    { label: "Home", icon: "pi pi-home", url: "/" },
    { label: "Formulario", icon: "pi pi-id-card", url: "/tarjeta" },
    { label: "Listado", icon: "pi pi-users", url: "/personas" },
  ];

  return (
    <Router>
      <div>
        {}
        <header style={{ textAlign: "center", padding: "1rem 0" }}>
          <h1 style={{ fontSize: "2.5rem", margin: 0, color: "#3f51b5" }}>
            📑 Ficha Personal
          </h1>
        </header>

        {}
        <Menubar model={items} />

        {}
        <main style={{ padding: "2rem" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tarjeta" element={<Tarjeta />} />
            <Route path="/personas" element={<Lista />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
