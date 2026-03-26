let idEditando = null;

function novo() {
    document.getElementById("formulario").style.display = "block";
}

function listar() {
    document.getElementById("formulario").style.display = "none";

    fetch('/pessoa')
        .then(res => res.json())
        .then(dados => {
            const nomes = document.getElementById("conteudo-nome");
            const telefones = document.getElementById("conteudo-telefone");
            const emails = document.getElementById("conteudo-email");

            nomes.innerHTML = "";
            telefones.innerHTML = "";
            emails.innerHTML = "";

            dados.forEach(p => {
                nomes.innerHTML += `
                <div style="display:flex; justify-content:space-between; align-items:center; height:40px;">
                    <span>${p.nome}</span>
                    <span>
                        <button onclick="editar(${p.idpessoa})">✏️</button>
                        <button onclick="excluir(${p.idpessoa})">🗑️</button>
                    </span>
                </div>
                `;

                telefones.innerHTML += `
                <div style="height:40px; display:flex; align-items:center;">
                    ${p.telefone}
                </div>
                `;

                emails.innerHTML += `
                <div style="height:40px; display:flex; align-items:center;">
                    ${p.email}
                </div>
                `;
            });
        });
}

function salvar() {
    const nome = document.getElementById("txtnome").value;
    const telefone = document.getElementById("txttelefone").value;
    const email = document.getElementById("txtemail").value;

    let metodo = 'POST';
    let url = '/pessoa';

    if (idEditando) {
        metodo = 'PUT';
        url = `/pessoa/${idEditando}`;
    }

    fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, telefone, email })
    })
    .then(res => res.json())
    .then(() => {
        idEditando = null;
        listar();
    });
}

window.onload = function () {
    listar();
}

function editar(id) {
    fetch(`/pessoa/${id}`)
    .then(res => res.json())
    .then(p => {
        document.getElementById("txtnome").value = p.nome;
        document.getElementById("txttelefone").value = p.telefone;
        document.getElementById("txtemail").value = p.email;

        document.getElementById("formulario").style.display = "block";

        idEditando = id;
    });
}

function excluir(id) {
    if (!confirm("Deseja excluir essa pessoa?")) return;

    fetch(`/pessoa/${id}`, {
        method: 'DELETE'
    })
    .then(() => listar());
}