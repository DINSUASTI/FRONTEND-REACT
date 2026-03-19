export async function getHelloMessage() {
  const response = await fetch(`${process.env.REACT_APP_API_URL}/hello`);

  if (!response.ok) {
    throw new Error("Error al consultar el backend");
  }

  return await response.text();
}

export async function postSaludo(nombre) {
  const response = await fetch(`${process.env.REACT_APP_API_URL}/saludo`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ nombre }),
  });

  if (!response.ok) {
    throw new Error("Error al enviar datos al backend");
  }

  return await response.json();
}