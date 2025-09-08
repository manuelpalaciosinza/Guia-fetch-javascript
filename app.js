const URL = "http://localhost:3000/usuarios";
const usuarios = document.getElementById("userList");
const inputNombre = document.getElementById("nombre");
const inputEmail = document.getElementById("email");
const enviar = document.getElementById("formUsuarios");

async function obtenerUsuarios() {
  try {
    const response = await fetch(URL);
    const listaUsuarios = await response.json();

    usuarios.innerHTML = " ";

    listaUsuarios.forEach((usuario) => {
      const li = document.createElement("li");
      li.textContent = `${usuario.nombre}: ${usuario.email}`;

      const botonEliminar = document.createElement("button");
      botonEliminar.textContent = "Eliminar";

      botonEliminar.addEventListener("click", () => eliminarUsuario(usuario.id));

      li.appendChild(botonEliminar);
      usuarios.appendChild(li);
    });
  } catch (error) {
    console.error("Error al obtener los usuarios:", error);
  }
}

async function eliminarUsuario(id) {
  try {
    await fetch(`${URL}/${id}`, { method: "DELETE" });
    await obtenerUsuarios();
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
  }
}

async function agregarUsuario() {
  event.preventDefault();

  const usuario = {
    nombre: inputNombre.value,
    email: inputEmail.value,
  };

  try {
    await fetch(URL, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(usuario),
    });

    inputNombre.value = "";
    inputEmail.value = "";

    await cargarUsuarios();
  } catch (error) {
    console.log("Error al cargar un nuevo usuario: ", error);
  }
}

obtenerUsuarios();
enviar.addEventListener("submit", agregarUsuario);
