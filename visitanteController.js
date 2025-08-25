import * as repo from '../repository/visitanteRepository.js';

export async function listar(req, res) {
  let registros = await repo.listarVisitantes();
  res.json(registros);
}

export async function consultar(req, res) {
  let registro = await repo.consultarVisitante(req.params.id);
  registro ? res.json(registro) : res.sendStatus(404);
}

export async function filtrarPorNome(req, res) {
  let registros = await repo.filtrarPorNome(req.query.nome);
  res.json(registros);
}

export async function criar(req, res) {
  let id = await repo.insertVisitante(req.body);
  res.status(201).json({ novoId: id });
}

export async function atualizar(req, res) {
  let ok = await repo.alterarVisitante(req.params.id, req.body);
  ok ? res.sendStatus(204) : res.sendStatus(404);
}

export async function deletar(req, res) {
  let ok = await repo.deletarVisitante(req.params.id);
  ok ? res.sendStatus(204) : res.sendStatus(404);
}
