import { useState } from "react";
import { postSaludo } from "../services/api";


function GreetingForm() {
  const [nombre, setNombre] = useState("");
  const [respuesta, setRespuesta] = useState("");
  const [error, setError] = useState("");

  const enviar = async (e) => {
    e.preventDefault();
    setError("");
    setRespuesta("");

    try {
      const data = await postSaludo(nombre);

      if (!nombre.trim()) {
        setError("El nombre es obligatorio");
        return;
      }

      setRespuesta(data.message);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <form onSubmit={enviar}>
        <input
          type="text"
          placeholder="Escribe tu nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <button type="submit">Enviar</button>
      </form>

      {respuesta && <p>{respuesta}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default GreetingForm;