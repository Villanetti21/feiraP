import * as repo from '../repository/qrcodeRepository.js';

export async function listar(req, res) {
  let registros = await repo.listarQRCodes();
  res.json(registros);
}

export async function consultar(req, res) {
  let registro = await repo.consultarQRCode(req.params.id);
  registro ? res.json(registro) : res.sendStatus(404);
}

export async function criar(req, res) {
  let id = await repo.insertQRCode(req.body);
  res.status(201).json({ novoId: id });
}

export async function atualizar(req, res) {
  let ok = await repo.alterarQRCode(req.params.id, req.body);
  ok ? res.sendStatus(204) : res.sendStatus(404);
}

export async function deletar(req, res) {
  let ok = await repo.deletarQRCode(req.params.id);
  ok ? res.sendStatus(204) : res.sendStatus(404);
}
