import { connection } from './connection.js';

export async function listarQRCodes() {
  let [rows] = await connection.query('select * from qrcode');
  return rows;
}

export async function consultarQRCode(id) {
  let [rows] = await connection.query('select * from qrcode where id_qrcode = ?', [id]);
  return rows[0];
}

export async function insertQRCode(qrcode) {
  let comando = 'insert into qrcode (id_visitante, numero_qrcode) values (?, ?)';
  let [result] = await connection.query(comando, [
    qrcode.id_visitante,
    qrcode.numero_qrcode
  ]);
  return result.insertId;
}

export async function alterarQRCode(id, qrcode) {
  let comando = 'update qrcode set id_visitante=?, numero_qrcode=? where id_qrcode=?';
  let [result] = await connection.query(comando, [
    qrcode.id_visitante,
    qrcode.numero_qrcode,
    id
  ]);
  return result.affectedRows > 0;
}

export async function deletarQRCode(id) {
  let [result] = await connection.query('delete from qrcode where id_qrcode=?', [id]);
  return result.affectedRows > 0;
}
