// Controller de Colaboradores
// Responsabilidade: ligar o menu -> conteúdo -> model

const cadastro = new CadastroColaborador();

// Chamada pelo roteador do index quando o usuário clica em "Colaboradores"
function carregarColaboradores() {
  document.getElementById("topbar-titulo").textContent = "Colaboradores";
  document.getElementById("conteudo").innerHTML = `
    <div class="card">
      <div class="card-titulo">Novo Colaborador</div>
      <div class="form-grid">
        <div class="campo">
          <label>Nome</label>
          <input type="text" id="nome" placeholder="Nome completo">
        </div>
        <div class="campo">
          <label>CPF</label>
          <input type="text" id="cpf" placeholder="000.000.000-00">
        </div>
        <div class="campo">
          <label>Matrícula</label>
          <input type="text" id="matricula" placeholder="M-001">
        </div>
        <div class="campo">
          <label>Data de Admissão</label>
          <input type="date" id="dataAdmissao">
        </div>
      </div>
      <button class="btn btn-primary" id="btnAdicionar">➕ Adicionar</button>
    </div> 

    <div class="card">
      <div class="card-titulo">Colaboradores Cadastrados</div>
      <div class="tabela-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>CPF</th>
              <th>Matrícula</th>
              <th>Admissão</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody id="tabelaColaboradores"></tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById("btnAdicionar").addEventListener("click", adicionarColaborador);
  renderizarTabela();
}

function adicionarColaborador() {
  const nome         = document.getElementById("nome").value.trim();
  const cpf          = document.getElementById("cpf").value.trim();
  const matricula    = document.getElementById("matricula").value.trim();
  const dataAdmissao = document.getElementById("dataAdmissao").value;

  if (!nome || !cpf || !matricula || !dataAdmissao) {
    alert("Preencha todos os campos.");
    return;
  }

  cadastro.adicionar(nome, cpf, matricula, dataAdmissao);
  renderizarTabela();

  // Limpa os campos após adicionar
  document.getElementById("nome").value = "";
  document.getElementById("cpf").value = "";
  document.getElementById("matricula").value = "";
  document.getElementById("dataAdmissao").value = "";
}

function renderizarTabela() {
  const tbody = document.getElementById("tabelaColaboradores");
  const lista = cadastro.listar();

  if (lista.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#94A3B8; padding:24px">Nenhum colaborador cadastrado ainda.</td></tr>`;
    return;
  }

  tbody.innerHTML = lista.map(c => `
    <tr>
      <td>${c.id}</td>
      <td>${c.nome}</td>
      <td>${c.cpf}</td>
      <td>${c.matricula}</td>
      <td>${c.dataAdmissao}</td>
      <td class="acoes">
        <button class="btn btn-perigo" onclick="excluirColaborador(${c.id})">🗑 Excluir</button>
      </td>
    </tr>
  `).join("");
}

function excluirColaborador(id) {
  if (!confirm("Excluir este colaborador?")) return;
  cadastro.excluir(id);
  renderizarTabela();
}
