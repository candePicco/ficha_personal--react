import { Link } from "react-router-dom";
import { Button } from "primereact/button";

export default function Home() {
  return (
    <div className="p-d-flex p-jc-center p-ai-center" style={{ height: "100vh" }}>
      <div className="p-text-center">
        <h1 style={{ marginBottom: "2rem", color: "#3f51b5" }}>Bienvenido</h1>
        <Link to="/tarjeta">
          <Button label="Ir al formulario" icon="pi pi-arrow-right" />
        </Link>
      </div>
    </div>
  );
}
