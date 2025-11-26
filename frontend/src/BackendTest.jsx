import { useEffect, useState } from 'react';
import axios from 'axios';

function BackendTest() {
  const [mensaje, setMensaje] = useState('Conectando...');

  const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

  useEffect(() => {
    axios.get(`${backendURL}/api/test`)
      .then((res) => {
        // Si res.data es un objeto, extrae el mensaje
        const mensajeBackend = res.data?.message || JSON.stringify(res.data);
        setMensaje(mensajeBackend);
      })
      .catch((err) => setMensaje(`Error: ${err.message}`));
  }, [backendURL]);

  return (
    <div style={{ marginTop: "20px", textAlign: "center", fontSize: "18px" }}>
      <p>Respuesta del Backend: <strong>{mensaje}</strong></p>
    </div>
  );
}

export default BackendTest;
