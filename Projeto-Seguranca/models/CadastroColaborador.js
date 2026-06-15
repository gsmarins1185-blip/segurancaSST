// Classe GERENTE: cuida da LISTA de colaboradores e do CRUD.
// Ela não "é" um colaborador — ela administra vários.
class CadastroColaborador {
  constructor() {
    this.lista = [];      // onde os colaboradores ficam guardados (em memória)
    this.proximoId = 1;   // gera um id automático e único para cada novo
  }

  // CREATE: cria um Colaborador novo e guarda na lista
  adicionar(nome, cpf, matricula, dataAdmissao) {
    const colaborador = new Colaborador(
      this.proximoId,
      nome,
      cpf,
      matricula,
      dataAdmissao
    );
    this.lista.push(colaborador);
    this.proximoId++;
    return colaborador;
  }

  // READ (todos): devolve a lista inteira
  listar() {
    return this.lista;
  }

  // READ (um): acha um colaborador pelo id
  buscarPorId(id) {
    return this.lista.find((c) => c.id === id);
  }

  // UPDATE: encontra pelo id e troca os dados
  editar(id, novosDados) {
    const colaborador = this.buscarPorId(id);
    if (!colaborador) return null; // não achou
    colaborador.nome = novosDados.nome;
    colaborador.cpf = novosDados.cpf;
    colaborador.matricula = novosDados.matricula;
    colaborador.dataAdmissao = novosDados.dataAdmissao;
    return colaborador;
  }

  // DELETE: remove da lista pelo id
  excluir(id) {
    const indice = this.lista.findIndex((c) => c.id === id);
    if (indice === -1) return false; // não achou
    this.lista.splice(indice, 1);
    return true;
  }
}

