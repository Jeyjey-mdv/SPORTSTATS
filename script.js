// script.js - Digital Academy (Equipo 06)

// Array local de la Parte 2 (DWEC). Se mantiene como copia de seguridad,
// pero en la integración final los datos se piden al servidor con fetch.
const cursosLocal = [
  { nombre: "Python básico", descripcion: "Introducción a la programación", precio: 80, icono: "🐍" },
  { nombre: "Diseño web", descripcion: "Fundamentos de HTML y CSS", precio: 90, icono: "🎨" },
  { nombre: "JavaScript", descripcion: "Programación en entorno cliente", precio: 110, icono: "⚡" },
  { nombre: "Ciberseguridad", descripcion: "Fundamentos de seguridad informática", precio: 120, icono: "🔒" },
  { nombre: "Cloud Computing", descripcion: "Introducción a servicios en la nube", precio: 100, icono: "☁️" },
  { nombre: "Bases de datos", descripcion: "Fundamentos de SQL", precio: 95, icono: "🗄️" }
];

let cursos = [];

const contenedor = document.getElementById("catalogo-cursos");
const buscador = document.getElementById("buscador");
const mensajeBusqueda = document.getElementById("mensaje-busqueda");

// ---------- Catálogo ----------
function crearTarjeta(curso) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta";
  const icono = document.createElement("div");
  icono.className = "tarjeta__icono";
  icono.setAttribute("aria-hidden", "true");
  icono.textContent = curso.icono || "📘";

  const titulo = document.createElement("h3");
  titulo.textContent = curso.nombre;

  const descripcion = document.createElement("p");
  descripcion.textContent = curso.descripcion;

  const precio = document.createElement("span");
  precio.className = "tarjeta__precio";
  precio.textContent = curso.precio + " €";

  tarjeta.append(icono, titulo, descripcion, precio);
  return tarjeta;
}

function mostrarCursos(lista) {
  contenedor.innerHTML = "";
  lista.forEach(curso => contenedor.appendChild(crearTarjeta(curso)));
}

// ---------- Carga desde el servidor (Entregable 5) ----------
async function cargarCursos() {
  try {
    const respuesta = await fetch("/cursos");
    if (!respuesta.ok) throw new Error("Error HTTP " + respuesta.status);
    cursos = await respuesta.json();
  } catch (error) {
    console.error("No se pudo contactar con el servidor:", error);
    cursos = cursosLocal; // plan B si falla el servidor
    mensajeBusqueda.textContent = "No se pudo conectar con el servidor. Mostrando datos locales.";
    mensajeBusqueda.hidden = false;
  }
  mostrarCursos(cursos);
}

// ---------- Buscador (Entregable 3) ----------
buscador.addEventListener("input", () => {
  const texto = buscador.value.trim().toLowerCase();
  const filtrados = cursos.filter(c => c.nombre.toLowerCase().includes(texto));

  mostrarCursos(filtrados);

  if (filtrados.length === 0) {
    mensajeBusqueda.textContent = `No se han encontrado cursos para "${buscador.value.trim()}".`;
    mensajeBusqueda.hidden = false;
  } else {
    mensajeBusqueda.hidden = true;
  }
});

// ---------- Formulario (Entregable 3) ----------
const formulario = document.getElementById("formulario");
const resultado = document.getElementById("resultado");

function marcarError(campo, mensaje) {
  document.getElementById("error-" + campo).textContent = mensaje;
  document.getElementById(campo).parentElement.classList.toggle("invalido", mensaje !== "");
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // evita recargar la página

  const nombre = document.getElementById("nombre").value.trim();
  const descripcion = document.getElementById("descripcion").value.trim();
  const precioTexto = document.getElementById("precio").value.trim();
  const precio = Number(precioTexto);
  let valido = true;

  marcarError("nombre", ""); marcarError("descripcion", ""); marcarError("precio", "");

  if (nombre === "") { marcarError("nombre", "El nombre es obligatorio."); valido = false; }
  if (descripcion === "") { marcarError("descripcion", "La descripción es obligatoria."); valido = false; }
  if (precioTexto === "") {
    marcarError("precio", "El precio es obligatorio."); valido = false;
  } else if (isNaN(precio) || precio < 0) {
    marcarError("precio", "El precio debe ser un número válido."); valido = false;
  }

  if (!valido) {
    resultado.hidden = true;
    return;
  }

  // textContent para que lo escrito no se interprete como HTML
  resultado.innerHTML = "<strong>Curso recibido correctamente:</strong><ul></ul>";
  const lista = resultado.querySelector("ul");
  [["Nombre", nombre], ["Descripción", descripcion], ["Precio", precio + " €"]].forEach(([etiqueta, valor]) => {
    const li = document.createElement("li");
    const b = document.createElement("b");
    b.textContent = etiqueta + ": ";
    li.appendChild(b);
    li.appendChild(document.createTextNode(valor));
    lista.appendChild(li);
  });
  resultado.hidden = false;
  formulario.reset();
});

// Arranque
cargarCursos();
