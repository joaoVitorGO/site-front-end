const form = document.getElementById("formComentario");
const lista = document.getElementById("listaComentarios");

let comentarios = JSON.parse(localStorage.getItem("comentarios")) || [];

function renderizar() {
    lista.innerHTML = "";
    comentarios.forEach(c => {
        const div = document.createElement("div");
        div.className = "comentario";
        div.innerHTML = `<strong>${c.nome}</strong><p>${c.texto}</p>`;
        lista.appendChild(div);
    });
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const texto = document.getElementById("mensagem").value;

    comentarios.push({ nome, texto });
    localStorage.setItem("comentarios", JSON.stringify(comentarios));

    form.reset();
    renderizar();
});

renderizar();

const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("claro");
});