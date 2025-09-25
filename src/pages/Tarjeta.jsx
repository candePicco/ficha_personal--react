import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "primereact/card";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Checkbox } from "primereact/checkbox";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import Swal from "sweetalert2";

export default function Tarjeta() {
  const location = useLocation();
  const navigate = useNavigate();
  const editPersona = location.state?.persona || null;

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [color, setColor] = useState("");
  const [acepta, setAcepta] = useState(false);
  const [tocado, setTocado] = useState({ nombre: false, email: false });
  const toast = useRef(null);

  useEffect(() => {
    if (editPersona) {
      setNombre(editPersona.nombre);
      setEmail(editPersona.email);
      setColor(editPersona.color);
      setAcepta(true); 
    }
  }, [editPersona]);

  const colores = [
    { label: "Rojo", value: "Rojo" },
    { label: "Azul", value: "Azul" },
    { label: "Verde", value: "Verde" },
  ];

  const validarEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const formularioValido =
    nombre.trim() !== "" && validarEmail(email) && color !== "" && acepta;

  const handleLimpiar = () => {
    setNombre("");
    setEmail("");
    setColor("");
    setAcepta(false);
    setTocado({ nombre: false, email: false });
  };

  const handleGuardar = () => {
    let personas = JSON.parse(localStorage.getItem("personas")) || [];

    if (editPersona) {
      
      personas = personas.map((p) =>
        p.email === editPersona.email ? { nombre, email, color } : p
      );
    } else {
    
      const existe = personas.some(
        (p) =>
          p.nombre.toLowerCase() === nombre.toLowerCase() &&
          p.email.toLowerCase() === email.toLowerCase()
      );

      if (existe) {
        Swal.fire({
          icon: "warning",
          title: "Persona ya registrada",
          text: "Use la lista para modificar datos existentes.",
        });
        return;
      }

      personas.push({ nombre, email, color });
    }

    Swal.fire({
      title: "¿Confirmar envío?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Sí, guardar",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.setItem("personas", JSON.stringify(personas));

        toast.current.show({
          severity: "success",
          summary: "Guardado",
          detail: editPersona
            ? "Datos actualizados correctamente"
            : "Datos guardados correctamente",
          life: 3000,
        });

        handleLimpiar();
        navigate("/personas"); 
      }
    });
  };

  return (
    <div className="p-d-flex p-jc-center p-mt-5">
      <Toast ref={toast} />
      <Card
        title={editPersona ? "Editar Persona" : "Formulario"}
        className="p-shadow-4"
        style={{ width: "450px", padding: "2rem" }}
      >
        {}
        <div className="p-field" style={{ marginBottom: "1.5rem" }}>
          <label htmlFor="nombre">Nombre</label>
          <InputText
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            onBlur={() => setTocado({ ...tocado, nombre: true })}
            placeholder="Ingrese su nombre"
            className="p-d-block p-mt-2"
          />
          {tocado.nombre && nombre.trim() === "" && (
            <small className="p-error">El nombre es obligatorio.</small>
          )}
        </div>

        {}
        <div className="p-field" style={{ marginBottom: "1.5rem" }}>
          <label htmlFor="email">Email</label>
          <InputText
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTocado({ ...tocado, email: true })}
            placeholder="Ingrese su email"
            className="p-d-block p-mt-2"
            disabled={!!editPersona}  
          />
          {tocado.email && !validarEmail(email) && (
            <small className="p-error">Ingrese un email válido.</small>
          )}
        </div>

        {}
        <div className="p-field" style={{ marginBottom: "1.5rem" }}>
          <label htmlFor="color">Color favorito</label>
          <Dropdown
            id="color"
            value={color}
            options={colores}
            onChange={(e) => setColor(e.value)}
            placeholder="Seleccione un color"
            className="p-d-block p-mt-2"
          />
        </div>

        {}
        <div className="p-field-checkbox p-mb-3" style={{ marginBottom: "1.5rem" }}>
          <Checkbox
            inputId="acepta"
            checked={acepta}
            onChange={(e) => setAcepta(e.checked)}
          />
          <label htmlFor="acepta">Acepto los términos</label>
        </div>

        {}
        <div className="p-d-flex p-jc-between">
          <Button
            label={editPersona ? "Actualizar" : "Guardar"}
            icon="pi pi-check"
            onClick={handleGuardar}
            disabled={!formularioValido}
          />
          <Button
            label="Limpiar"
            icon="pi pi-times"
            className="p-button-secondary"
            onClick={handleLimpiar}
          />
        </div>
      </Card>
    </div>
  );
}
