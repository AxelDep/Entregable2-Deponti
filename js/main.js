const materias = [
  "Matemática I",
  "Programación I",
  "Base de Datos",
  "Arquitectura de Computadoras",
  "Inglés Técnico"
];

let materiasInscritas = JSON.parse(localStorage.getItem("materiasInscritas")) || [];


function mostrarMateriasDisponibles() {
  const lista = document.getElementById("materias-lista");
  lista.innerHTML = "";
  materias.forEach(materia => {
    const btn = document.createElement("button");
    btn.textContent = materiasInscritas.includes(materia) 
                      ? `Inscrito: ${materia}` 
                      : `Inscribirse a ${materia}`;
    if (materiasInscritas.includes(materia)) {
      btn.classList.add("inscrito");
    }
    btn.onclick = () => inscribirMateria(materia, btn);
    lista.appendChild(btn);
  });
}

function mostrarMateriasInscritas() {
  const lista = document.getElementById("materias-inscritas");
  lista.innerHTML = "";
  materiasInscritas.forEach(materia => {
    const li = document.createElement("li");
    li.textContent = materia;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.classList.add("eliminar-btn");
    btnEliminar.onclick = () => eliminarMateria(materia);

    li.appendChild(btnEliminar);
    lista.appendChild(li);
  });
}


function inscribirMateria(materia, boton) {
  if (!materiasInscritas.includes(materia)) {
    materiasInscritas.push(materia);
    guardarEnStorage();
    mostrarMateriasInscritas();
    mostrarToast(`✅ Inscripción exitosa: ${materia}`, "success");

    
    boton.textContent = `Inscrito: ${materia}`;
    boton.classList.add("inscrito");
    boton.disabled = true;
  } else {
    mostrarToast(`❌ Ya estabas inscrito en ${materia}`, "error");
  }
}


function eliminarMateria(materia) {
  materiasInscritas = materiasInscritas.filter(m => m !== materia);
  guardarEnStorage();
  mostrarMateriasInscritas();
  mostrarToast(`❌ Eliminaste: ${materia}`, "error");

 
  mostrarMateriasDisponibles();
}


function guardarEnStorage() {
  localStorage.setItem("materiasInscritas", JSON.stringify(materiasInscritas));
}


document.getElementById("btn-resumen").addEventListener("click", () => {
  const modal = document.getElementById("modalResumen");
  const lista = document.getElementById("resumenLista");
  lista.innerHTML = "";

  if (materiasInscritas.length === 0) {
    lista.innerHTML = "<li>No hay materias inscritas</li>";
  } else {
    materiasInscritas.forEach(m => {
      const li = document.createElement("li");
      li.textContent = m;
      lista.appendChild(li);
    });
  }

  modal.style.display = "block";
});


document.getElementById("cerrarModal").addEventListener("click", () => {
  document.getElementById("modalResumen").style.display = "none";
});


function mostrarToast(mensaje, tipo = "success") {
  const contenedor = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.classList.add("toast", tipo);
  toast.innerHTML = mensaje;

  contenedor.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

mostrarMateriasDisponibles();
mostrarMateriasInscritas();
