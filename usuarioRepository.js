import { connection } from './connection.js';

export async function listarUsuarios() {
  let [rows] = await connection.query('select * from usuario');
  return rows;
}

export async function consultarUsuario(id) {
  let [rows] = await connection.query('select * from usuario where id_usuario = ?', [id]);
  return rows[0];
}

export async function insertUsuario(usuario) {
  let comando = 'insert into usuario (nome, email, senha) values (?, ?, ?)';
  let [result] = await connection.query(comando, [
    usuario.nome,
    usuario.email,
    usuario.senha
  ]);
  return result.insertId;
}

export async function alterarUsuario(id, usuario) {
  let comando = 'update usuario set nome=?, email=?, senha=? where id_usuario=?';
  let [result] = await connection.query(comando, [
    usuario.nome,
    usuario.email,
    usuario.senha,
    id
  ]);
  return result.affectedRows > 0;
}

export async function deletarUsuario(id) {
  let [result] = await connection.query('delete from usuario where id_usuario=?', [id]);
  return result.affectedRows > 0;
}
