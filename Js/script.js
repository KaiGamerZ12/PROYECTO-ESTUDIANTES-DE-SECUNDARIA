function actualizarHora(){

    let fecha =
    new Date();

    document
    .getElementById(
    "hora")
    .innerHTML =
    fecha.toLocaleTimeString();

    document
    .getElementById(
    "fecha")
    .innerHTML =
    fecha.toLocaleDateString();
}

setInterval(
actualizarHora,
1000);

const fecha = new Date();

const opciones = {
weekday:'long',
year:'numeric',
month:'long',
day:'numeric'
};

const elemento =
document.getElementById("fechaActual");

if(elemento){
elemento.innerHTML =
fecha.toLocaleDateString('es-ES', opciones);
}
const formulario =
document.getElementById("formEstudiante");

if(formulario){

formulario.addEventListener("submit",

function(e){

e.preventDefault();

alert(
"Estudiante registrado correctamente"
);

this.reset();

});

}
const botonesEliminar =
document.querySelectorAll(".eliminar");

botonesEliminar.forEach(boton => {

boton.addEventListener("click", () => {

if(confirm("¿Eliminar estudiante?")){

boton.closest("tr").remove();

}

});

});

const formMatricula =
document.getElementById("formMatricula");

if(formMatricula){

formMatricula.addEventListener("submit",

function(e){

e.preventDefault();

alert(
"Matrícula registrada correctamente"
);

this.reset();

});

}
const boletas =
document.querySelectorAll(".btn-azul");

boletas.forEach(btn => {

btn.addEventListener("click", () => {

alert(
"Boleta descargada correctamente"
);

});

});
const botonesReportes =
document.querySelectorAll(
".reportes-botones button"
);

botonesReportes.forEach(btn => {

btn.addEventListener("click", () => {

alert(
"Función de reporte simulada correctamente"
);

});

});
document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.getElementById("loginForm");

    if(formulario){

        formulario.addEventListener("submit", function(e){

            e.preventDefault();

            let usuario =
            document.getElementById("usuario").value;

            let password =
            document.getElementById("password").value;

            let error =
            document.getElementById("mensajeError");

            // ADMINISTRADOR

            if(
                usuario === "admin" &&
                password === "admin123"
            ){

                window.location.href =
                "dashboard.html";

            }

            // SECRETARIA

            else if(
                usuario === "secretaria" &&
                password === "secre123"
            ){

                alert("Ingreso como Secretaria");

                window.location.href =
                "dashboard-secretaria.html";

            }

            // PADRE

            else if(
                usuario === "padre" &&
                password === "padre123"
            ){

                alert("Ingreso como Padre de Familia");

                window.location.href =
                "padre-familia.html";

            }

            else{

                error.innerHTML =
                "❌ Usuario o contraseña incorrectos";

            }

        });

    }

});