import * as visitanteController from './controller/visitanteController.js';
import * as usuarioController from './controller/usuarioController.js';
import * as qrcodeController from './controller/qrcodeController.js';


export function adicionarRotas(api) {

  api.get('/visitante', visitanteController.listar);
  api.get('/visitante/filtro', visitanteController.filtrarPorNome);
  api.get('/visitante/:id', visitanteController.consultar);
  api.post('/visitante', visitanteController.criar);
  api.put('/visitante/:id', visitanteController.atualizar);
  api.delete('/visitante/:id', visitanteController.deletar);


  api.get('/usuario', usuarioController.listar);
  api.get('/usuario/:id', usuarioController.consultar);
  api.post('/usuario', usuarioController.criar);
  api.put('/usuario/:id', usuarioController.atualizar);
  api.delete('/usuario/:id', usuarioController.deletar);


  api.get('/qrcode', qrcodeController.listar);
  api.get('/qrcode/:id', qrcodeController.consultar);
  api.post('/qrcode', qrcodeController.criar);
  api.put('/qrcode/:id', qrcodeController.atualizar);
  api.delete('/qrcode/:id', qrcodeController.deletar);

 


  api.get('/', (req, res) => res.send('API FeiraP funcionando! 😏'));
}
