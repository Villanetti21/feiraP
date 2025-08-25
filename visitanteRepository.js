import { connection } from './connection.js';

export async function listarVisitantes() {
  let [rows] = await connection.query('select * fomvisitante');
  return rows;
}

export async function consultarVisitante(id) {
  let [rows] = await connection.query('select * fom visitante where id_visitante = ?', [id]);
  return rows[0];
}

export async function filtrarPorNome(nome) {
  let [rows] = await connection.query('select * fom visitante where nome LIKE ?', ['%' + nome + '%']);
  return rows;
}

export async function insertVisitante(visitante) {
  let comando = `
    insert into visitante (nome, escolaridade, interesse, previsao_de_chegada, email, sabendo_feira, telefone, ex_aluno, cpf)
    values (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  let [result] = await connection.query(comando, [
    visitante.nome,
    visitante.escolaridade,
    visitante.interesse,
    visitante.previsao_de_chegada,
    visitante.email,
    visitante.sabendo_feira,
    visitante.telefone,
    visitante.ex_aluno,
    visitante.cpf
  ]);
  return result.insertId;
}

export async function alterarVisitante(id, visitante) {
  let comando = `
    update visitante
    set nome=?, 
    escolaridade=?, 
    interesse=?, 
    previsao_de_chegada=?, 
    email=?, 
    sabendo_feira=?, 
    telefone=?, 
    ex_aluno=?, 
    cpf=?
    where id_visitante=?
  `;
  let [result] = await connection.query(comando, [
    visitante.nome,
    visitante.escolaridade,
    visitante.interesse,
    visitante.previsao_de_chegada,
    visitante.email,
    visitante.sabendo_feira,
    visitante.telefone,
    visitante.ex_aluno,
    visitante.cpf,
    id
  ]);
  return result.affectedRows > 0;
}

export async function deletarVisitante(id) {
  let [result] = await connection.query('delete from visitante where id_visitante = ?', [id]);
  return result.affectedRows > 0;
}
