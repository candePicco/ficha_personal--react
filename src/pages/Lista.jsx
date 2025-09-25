import { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function Lista() {
  const [personas, setPersonas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("personas")) || [];
    setPersonas(data);
  }, []);

  const handleEliminar = (email) => {
    Swal.fire({
      title: "¿Eliminar esta persona?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
    }).then((result) => {
      if (result.isConfirmed) {
        const nuevasPersonas = personas.filter((p) => p.email !== email);
        localStorage.setItem("personas", JSON.stringify(nuevasPersonas));
        setPersonas(nuevasPersonas);
        Swal.fire("Eliminado", "La persona ha sido eliminada", "success");
      }
    });
  };

  const handleEditar = (persona) => {
    navigate("/tarjeta", { state: { persona } }); 
  };

  const accionesTemplate = (rowData) => (
    <div className="p-d-flex p-ai-center">
      <Button
        icon="pi pi-pencil"
        className="p-button-rounded p-button-text p-mr-2"
        onClick={() => handleEditar(rowData)}
      />
      <Button
        icon="pi pi-trash"
        className="p-button-rounded p-button-danger p-button-text"
        onClick={() => handleEliminar(rowData.email)}
      />
    </div>
  );

  return (
    <div className="p-d-flex p-jc-center p-mt-5">
      <div style={{ width: "90%" }}>
        <h2 className="p-text-center p-mb-4" style={{ color: "#3f51b5" }}>
          Lista de Personas Registradas
        </h2>
        {personas.length === 0 && (
          <p style={{ textAlign: "center", fontStyle: "italic" }}>
            No hay personas registradas.
          </p>
        )}
        <DataTable value={personas} responsiveLayout="scroll" stripedRows>
          <Column field="nombre" header="Nombre" />
          <Column field="email" header="Email" />
          <Column field="color" header="Color favorito" />
          <Column
            header="Acciones"
            body={accionesTemplate}
            style={{ width: "120px" }}
          />
        </DataTable>
      </div>
    </div>
  );
}