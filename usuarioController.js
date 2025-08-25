import * as repo from '../repository/usuarioRepository.js';

export async function listar(req, res) {
  let registros = await repo.listarUsuarios();
  res.json(registros);
}

export async function consultar(req, res) {
  let registro = await repo.consultarUsuario(req.params.id);
  registro ? res.json(registro) : res.sendStatus(404);
}

export async function criar(req, res) {
  let id = await repo.insertUsuario(req.body);
  res.status(201).json({ novoId: id });
}

export async function atualizar(req, res) {
  let ok = await repo.alterarUsuario(req.params.id, req.body);
  ok ? res.sendStatus(204) : res.sendStatus(404);
}

export async function deletar(req, res) {
  let ok = await repo.deletarUsuario(req.params.id);
  ok ? res.sendStatus(204) : res.sendStatus(404);
}
