const lista = document.getElementById("usuarios");
const inputNombre = document.getElementById("name");
const inputEmail = document.getElementById("email");
const botonEnviar = document.getElementById("formulario");
const URL = "http://localhost:3000/usuarios";

async function eliminarUsuario(id) {
  try {
    await fetch(`${URL}/${id}`, { method: "DELETE" });
    await listarUsuarios();
  } catch (error) {
    console.error("Error al eliminar el usuario");
  }
}

async function listarUsuarios() {
  try {
    const response = await fetch(URL);
    const data = await response.json();

    usuarios.innerHTML = " ";

    data.forEach((usuario) => {
      const itemLista = document.createElement("li");
      itemLista.textContent = `${usuario.nombre} ${usuario.email}`;

      const botonEliminar = document.createElement("button");
      botonEliminar.innerText = "Eliminar";
      botonEliminar.addEventListener("click", () =>
        eliminarUsuario(usuario.id)
      );

      itemLista.appendChild(botonEliminar);
      lista.appendChild(itemLista);
    });
  } catch (error) {
    console.error("Error al listar los usuarios");
  }
}

async function agregarUsuario() {
  event.preventDefault();

  const usuario = {
    nombre: inputNombre.value,
    email: inputEmail.value,
  };
  try {
    const response = fetch(URL, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(usuario),
    });

    inputEmail.value = "";
    inputNombre.value = "";

    listarUsuarios();
  } catch (error) {
    console.error("Error al cargar el usuario");
  }
}

listarUsuarios();
botonEnviar.addEventListener("submit", agregarUsuario);
