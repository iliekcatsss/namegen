import { nombres, apellidos } from "/names.js";

// lol

const resNombre = document.getElementById("nombre");
const resApellido = document.getElementById("apellido");

const btnNombre = document.getElementById("randomNombre");
const btnApellido = document.getElementById("randomApellido");

const copiar = document.getElementById("copiar");
const historial = document.getElementById("historial");

document.getElementById("generar").addEventListener("click", () => {
  const nombre = nombres[Math.floor(Math.random() * nombres.length)];
  const apellido = apellidos[Math.floor(Math.random() * apellidos.length)];

  resNombre.innerHTML = nombre;
  resApellido.innerHTML = apellido;

  btnNombre.style.display = "block";
  btnApellido.style.display = "block";
  copiar.style.display = "block";

  // añadir al historial
  const historialList = document.getElementById("historial-list");
  const li = document.createElement("li");
  li.textContent = `${nombre} ${apellido}`;
  historialList.appendChild(li);
});

const nombresLabel = document.getElementById("nombres");
const apellidosLabel = document.getElementById("apellidos");

const ulNombres = document.createElement("ul");
nombres.forEach((item) => {
  const li = document.createElement("li");
  li.textContent = item;
  ulNombres.appendChild(li);
});
nombresLabel.appendChild(ulNombres);

const ulApellidos = document.createElement("ul");
apellidos.forEach((item) => {
  const li = document.createElement("li");
  li.textContent = item;
  ulApellidos.appendChild(li);
});
apellidosLabel.appendChild(ulApellidos);

// collapsible
function toggleCollapsible(btn, openTxt) {
  btn.nextElementSibling.classList.toggle("open");
  btn.classList.toggle("active");

  btn.innerHTML = btn.classList.contains("active")
    ? openTxt
    : btn.dataset.original;
}

document
  .querySelector(".collapsible-btn")
  .addEventListener("click", function () {
    if (!this.dataset.original) this.dataset.original = this.innerHTML;
    toggleCollapsible(this, "Cerrar lista completa");
  });

// searchbar
document.querySelectorAll(".searchbar").forEach((input, i) => {
  const listId = i === 0 ? "nombres" : "apellidos";
  input.addEventListener("input", () => {
    const q = input.value.toLowerCase();
    document.querySelectorAll(`#${listId} li`).forEach((li) => {
      li.style.display = li.textContent.toLowerCase().includes(q) ? "" : "none";
    });
  });
});

// funfact
document.addEventListener("DOMContentLoaded", () => {
  let total = (nombres.length * apellidos.length).toLocaleString();

  function funfact() {
    const facts = [
      `hay hasta <strong>${total}</strong> combinaciones de nombres distintas`,
      `este sitio fue creado por <a href="https://github.com/iliekcatsss/">ILikeCats</a>`,
      `console.log("¡Hola Mundo!")`,
      `no sé programar`,
      `Linux es GENUINAMENTE mejor que Windows`,
      `tengo hambre`,
      `puse esto para intentar ser gracioso`,
      `hice esta cosa porque no tengo creatividad`,
      `hotel`,
      `Claude > ChatGPT`,
      `Squirtle es el mejor inicial de Kanto`,
    ];

    const choice = facts[Math.floor(Math.random() * facts.length)];
    return choice;
  }

  document.getElementById("lol").innerHTML = `¿Sabías que... ${funfact()}?`;
});

btnNombre.addEventListener("click", () => {
  randomizar("nombre");
});
btnApellido.addEventListener("click", () => {
  randomizar("apellido");
});

let random = "";
function randomizar(sex) {
  if (sex === "nombre") {
    random = nombres[Math.floor(Math.random() * nombres.length)];
    resNombre.innerHTML = random;
  } else {
    random = apellidos[Math.floor(Math.random() * apellidos.length)];
    resApellido.innerHTML = random;
  }
}

// tocar
document.querySelectorAll("#apellidos li").forEach((li) => {
  li.addEventListener("click", () => {
    resApellido.innerHTML = li.textContent;
    btnNombre.style.display = "block";
    btnApellido.style.display = "block";
    copiar.style.display = "block";
  });
});

document.querySelectorAll("#nombres li").forEach((li) => {
  li.addEventListener("click", () => {
    resNombre.innerHTML = li.textContent;
    btnNombre.style.display = "block";
    btnApellido.style.display = "block";
    copiar.style.display = "block";
  });
});

// copiar
copiar.addEventListener("click", () => {
  const nombre = document.getElementById("nombre").textContent;
  const apellido = document.getElementById("apellido").textContent;

  navigator.clipboard.writeText(`${nombre} ${apellido}`);
  copiar.textContent = "Copiado";
  setTimeout(() => (copiar.textContent = "Copiar"), 500);
});

// historial
historial.addEventListener("click", () => {
  const historialContenido = document.getElementById("historial-contenido");
  historialContenido.style.display =
    historialContenido.style.display === "none" ? "block" : "none";
});

// limpiar historial
limpiar.addEventListener("click", () => {
  const historialList = document.getElementById("historial-list");
  historialList.innerHTML = "";
});
