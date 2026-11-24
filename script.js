
const formulario = document.getElementById("formulario");
const input = document.getElementById("mensaje");
const chat = document.getElementById("chat");
const boton = formulario.querySelector("button");

function agregarMensaje(texto, rol) {
    const mensaje = document.createElement("div");

    mensaje.classList.add("mensaje", rol);
    mensaje.textContent = texto;

    chat.appendChild(mensaje);
    chat.scrollTop = chat.scrollHeight;

    return mensaje;
}

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const texto = input.value.trim();

    if (texto === "" || boton.disabled) {
        return;
    }

    agregarMensaje(texto, "usuario");

    input.value = "";
    boton.disabled = true;

    const respuesta = agregarMensaje("Pensando...", "bot");

    try {
        const res = await fetch("http://localhost:8000/chat/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ texto: texto })
        });

        if (!res.ok) {
            throw new Error("Error del servidor");
        }

        const datos = await res.json();

        respuesta.textContent = datos.Respuesta;

    } catch (error) {
        respuesta.textContent = "No se pudo obtener una respuesta.";
        console.log(error);
    } finally {
        boton.disabled = false;
        input.focus();
        chat.scrollTop = chat.scrollHeight;
    }
});
