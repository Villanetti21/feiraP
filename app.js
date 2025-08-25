import express from 'express';
import { adicionarRotas } from './rotas.js';

let api = express();
api.use(express.json());

adicionarRotas(api);

api.listen(5010, () => console.log('API subiu com sucesso!!!'));
