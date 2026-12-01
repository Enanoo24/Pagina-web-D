// ===== MENU HAMBURGUESA =====
const menuToggle = document.getElementById("menu-toggle")
const menuNav = document.getElementById("menu-nav")

function cerrarMenu() {
    menuNav.classList.remove("abierto")
    menuToggle.classList.remove("activo")
    menuToggle.setAttribute("aria-expanded", "false")
    menuToggle.setAttribute("aria-label", "Abrir menú")
}

menuToggle.addEventListener("click", () => {
    const abierto = menuNav.classList.toggle("abierto")
    menuToggle.classList.toggle("activo", abierto)
    menuToggle.setAttribute("aria-expanded", abierto)
    menuToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú")
})

// cerrar al tocar un enlace, con Escape, o al agrandar la pantalla
menuNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", cerrarMenu))
document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarMenu() })
window.addEventListener("resize", () => { if (window.innerWidth > 768) cerrarMenu() })

// ===== FORMULARIO =====
const boton = document.getElementById("enviar")

boton.addEventListener("click", (e) => {
    e.preventDefault()

    const nombre = document.getElementById("nombre")
    const email = document.getElementById("email")
    const proyecto = document.getElementById("proyecto")
    const ingles = document.getElementById("ingles")
    const español = document.getElementById("español")
    const aleman = document.getElementById("aleman")
    const selct = document.getElementById("nivel")
    const check = document.getElementById("terminos")
    const idiomaSeleccionado = ingles.checked || español.checked || aleman.checked;

    if (nombre.value === "" || email.value === "" || proyecto.value === "" || !idiomaSeleccionado || !check.checked || selct.value === "") {
        Swal.fire({
            title: "LLENE LOS CAMPOS! 😑",
            icon: "error",
            draggable: true
        });
    }

    else {

        Swal.fire({
            position: "top-end",
            icon: "success",
            title: "",
            showConfirmButton: false,
            timer: 1500
        });

        const tabla = document.getElementById("tabla")
        const tr = document.createElement("tr")
        const td_nombre = document.createElement("td")
        const td_email = document.createElement("td")
        const td_proyecto = document.createElement("td")

        td_nombre.textContent = nombre.value
        td_email.textContent = email.value
        td_proyecto.textContent = proyecto.value

        tr.append(td_nombre, td_proyecto, td_email)
        tabla.appendChild(tr)

        nombre.value = ""
        proyecto.value = ""
        email.value = ""

        if (idiomaSeleccionado || check.checked || !selct.value === "") {
            ingles.checked = false;
            español.checked = false;
            aleman.checked = false;
            check.checked = false;
            selct.value = ""
            selct.selectedIndex = 0;
        }

    }

});
