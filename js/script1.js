// 🔐 Simulación de base de datos de usuarios
const usuarios = [
  { usuario: "admin", contrasena: "1234" },
  { usuario: "chef", contrasena: "pupusa" }
];

// 📦 Base de datos de recetas (localStorage)
const recetas = JSON.parse(localStorage.getItem("recetas")) || [];

// 🧁 Guardar receta nueva
document.getElementById("formReceta").addEventListener("submit", e => {
  e.preventDefault();
  const nombre = document.getElementById("nombreReceta").value;
  const desc = document.getElementById("descripcionReceta").value;
  const cat = document.getElementById("categoriaReceta").value;

  recetas.push({ nombre, desc, cat });
  localStorage.setItem("recetas", JSON.stringify(recetas));
  alert("Receta agregada correctamente 🎉");
  e.target.reset();
});

// 🔍 Buscar receta
document.getElementById("btnBuscar").addEventListener("click", () => {
  const texto = document.getElementById("search").value.toLowerCase();
  const resultados = recetas.filter(r => r.nombre.toLowerCase().includes(texto));
  alert(resultados.length ? "Se encontraron " + resultados.length + " recetas" : "No se encontraron recetas.");
});

// 🟢 Simulación de inicio de sesión
function iniciarSesion() {
  let usuario = document.getElementById("usuario").value;
  let clave = document.getElementById("clave").value;

  if (usuario && clave) {
    // Guardamos datos en "localStorage" (simula base de datos)
    localStorage.setItem("usuario", usuario);
    alert("Bienvenido " + usuario + " 👋");
    document.getElementById("loginForm").style.display = "none";

    // Cambia el texto del botón
    document.getElementById("loginBtn").textContent = "Cerrar Sesión";
    document.getElementById("loginBtn").onclick = cerrarSesion;
  } else {
    alert("Por favor completa todos los campos.");
  }
}

// 🔴 Cerrar sesión
function cerrarSesion() {
  localStorage.removeItem("usuario");
  alert("Sesión cerrada.");
  document.getElementById("loginBtn").textContent = "Iniciar Sesión";
  document.getElementById("loginBtn").onclick = mostrarLogin;
}