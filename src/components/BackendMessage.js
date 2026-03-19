import { useState } from "react";
import { getHelloMessage } from "../services/api";

function BackendMessage() {
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const consultarBackend = async () => {
    setCargando(true);
    setError("");
    setMensaje("");

    try {
      const data = await getHelloMessage();
      setMensaje(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div>
      <button onClick={consultarBackend}>Consultar backend</button>

      {cargando && <p>Cargando...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {mensaje && <p>{mensaje}</p>}
    </div>
  );
}

export default BackendMessage;