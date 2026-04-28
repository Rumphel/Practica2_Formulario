function validarFormulario(event){
    event.preventDefault();
    const nombre = document.getElementById("nombre").value;
    const ocupacion = document.getElementById("ocupacion").value;
    const correo = document.getElementById("correo").value;
    const ingresos = document.getElementById("ingresos").value;
    const fijos = document.getElementById("fijos").value;
    const variables = document.getElementById("variables").value;

    if(nombre.trim()==="" || ocupacion.trim()==="" || correo.trim()==="" || ingresos.trim()==="" || fijos.trim()==="" || variables.trim()==="")
    {
        alert("Todos los campos son obligatorios");
        return;
    }
    alert("Formulario valido");
}