const API_URL = "https://68bed4899c70953d96edc65e.mockapi.io/api/alunos";
const contatosDiv = document.getElementById("contatos");
const form = document.getElementById("form-contato");
const tabButtons = document.querySelectorAll(".tab-button");
const tabContents = document.querySelectorAll(".tab-content");

// Lógica das abas
tabButtons.forEach(button => {
    button.addEventListener("click", () => {
        // Desativa todas as abas e conteúdos
        tabButtons.forEach(btn => btn.classList.remove("active"));
        tabContents.forEach(content => content.classList.remove("active"));

        // Ativa a aba e o conteúdo clicados
        const tabId = button.getAttribute("data-tab");
        document.getElementById(tabId).classList.add("active");
        button.classList.add("active");

        // Se a aba de contatos for ativada, recarregar a lista
        if (tabId === "contatos-list") {
            carregarContatos();
        }
    });
});

// Função para buscar e mostrar contatos
async function carregarContatos() {
    contatosDiv.innerHTML = "<p>Carregando...</p>";
    try {
        const res = await fetch(API_URL);
        const contatos = await res.json();
        contatosDiv.innerHTML = "";
        if (contatos.length === 0) {
            contatosDiv.innerHTML = "<p>Nenhum contato adicionado ainda. 😔</p>";
        } else {
            contatos.forEach(c => {
                const card = document.createElement("div");
                card.classList.add("card");
                card.innerHTML = `
                    <img src="${c.foto}" alt="Foto de ${c.nome}">
                    <h3>${c.nome}</h3>
                    <p>📍 ${c.cidade}</p>
                    <p>📞 ${c.telefone}</p>
                `;
                contatosDiv.appendChild(card);
            });
        }
    } catch (error) {
        contatosDiv.innerHTML = "<p>Erro ao carregar contatos.</p>";
        console.error(error);
    }
}

// Função para adicionar novo contato
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const novoContato = {
        nome: document.getElementById("nome").value,
        cidade: document.getElementById("cidade").value,
        telefone: document.getElementById("telefone").value,
        foto: document.getElementById("foto").value,
    };
    try {
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novoContato),
        });
        form.reset();
        carregarContatos(); // Atualiza a lista
        // Muda para a aba de contatos após adicionar
        document.querySelector("[data-tab='contatos-list']").click();
    } catch (error) {
        alert("Erro ao adicionar contato.");
        console.error(error);
    }
});

// Carrega contatos na abertura da página
carregarContatos();