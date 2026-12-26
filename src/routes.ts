import { Router } from 'express';
import multer from 'multer';

import { CreateApiController } from './controllers/api/api'

import { CreateUserController } from './controllers/user/CreateUserController'
import { CreateRelatedUserController } from './controllers/user/CreateRelatedUserController'
import { igpmController } from "./controllers/igpmController"
import { UpdateUserController } from './controllers/user/UpdateUserController'
import { UpdateRelatedUserController } from './controllers/user/UpdateRelatedUserController'
import { pdfController } from './controllers/pdfcontroller'

import { AddJobController } from "./controllers/jobs/AddJobController"
import { FetchJobController } from "./controllers/jobs/FetchJobController"
import { UpdateJobController } from "./controllers/jobs/UpdateJobController"
import { GetJobController } from "./controllers/jobs/GetJobController"
import { ListJobController } from "./controllers/jobs/ListJobController"


import { AuthUserController } from './controllers/user/AuthUserController'
import { DetailUserController } from './controllers/user/DetailUserController'
import { AddCategoryController } from './controllers/category/AddCategoryController'
import { ListCategoryController } from './controllers/category/ListCategoryController'
import { DeleteCategoryController } from './controllers/category/DeleteCategoryController'
import { UpdateCategoryController } from './controllers/category/UpdateCategoryController'
import { DetailCategoryController } from './controllers/category/DetailCategoryController'
import { CreateProductController } from './controllers/product/CreateProductController'
import { CreateProductMensagemController } from './controllers/product/CreateProductMensagemController'
import { ListProductsController } from './controllers/product/ListProductsController'
import { ListProductsControllerStatus } from './controllers/product/ListProductsControllerStatus'
import { GetProductController } from './controllers/product/GetProductController'

import { crytoControler} from "./controllers/cryptoController"

import { tiersController } from './controllers/configController'
import { dashboardController } from "./controllers/dashboard"

import { DeleteProductController } from './controllers/product/DeleteProductController'
import { ListByCategoryController } from './controllers/product/ListByCategoryController'
import { ListCategoryTicketController } from './controllers/category/ListCategoryTicketController'

import { ListaMenuAcessoController } from './controllers/menuacesso/ListaMenuAcessoController'
import { ListGruposController } from './controllers/grupos/ListGruposController'
import { ListGruposUsuarioController } from './controllers/grupos/ListGruposUsuarioController'
import { CreateGruposController } from './controllers/grupos/AddGruposController'
import { DeleteGruposController } from './controllers/grupos/DeleteGruposController'
import { UpdateGruposController } from './controllers/grupos/UpdateGruposController'

import { ListFuncionalidadesController } from './controllers/funcionalidades/ListFuncionalidadessController'
import { AddFuncionalidadessController } from './controllers/funcionalidades/AddFuncionalidadessController'
import { DeleteFuncionalidadesController } from './controllers/funcionalidades/DeleteFuncionalidadesController'
import { UpdateFuncionalidadesController } from './controllers/funcionalidades/UpdateFuncionalidadesController'

import { userController } from './controllers/userController'
import { empresasControllerController } from './controllers/empresasController'
import { tipompresasController } from './controllers/tipoempresaController'
import { DownloadController } from './controllers/DownloadController'
import { TicketDownloadController } from './controllers/TicketDownloadController'

import { CreateTicketController } from './controllers/ticket/CreateTicketController'
import { CreateTicketMensagemController } from './controllers/ticket/CreateTicketMensagemController'
import { ListTicketController } from './controllers/ticket/ListTicketController'
import { ListTicketRelatedControllerStatus } from "./controllers/ticket/ListTicketRelatedControllerStatus"
import { ListTicketControllerStatus } from './controllers/ticket/ListTicketControllerStatus'
import { GetTicketController } from './controllers/ticket/GetTicketController'
import { PostTicketCloseController } from "./controllers/ticket/PostTicketCloseController"


import { DeleteTicketController } from './controllers/ticket/DeleteTicketController'

import { correiosController } from "./controllers/correiosController"

import { llavesControler } from "./controllers/llavesController"


import uploadConfig from './config/multer'


import { isAuthenticated } from './middlewares/isAuthenticated'
import { cwAuthenticate } from './middlewares/cwAuthenticate'

import { UpdateProductController } from './controllers/product/UpdateProductController';
import { UpdateTicketController } from './controllers/ticket/UpdateTicketController';
import { tipalgoritmosController } from './controllers/tipoalgoritmosController';

import { AddCWController } from './controllers/cardwizard/CardFormatsController'

import { printerControler } from './controllers/printersController'
import { cmcControler } from './controllers/cmcController'



const router = Router();
router.use(async (req, res, next) => {
  return await isAuthenticated(req, res, next);  // verifica as rotas que necesitam token y loga acesso
  // Proceed to the next middleware/route handler
});


//const upload = multer( uploadConfig.upload("./uploads") )  ;
router.get('/api', new CreateApiController().handle);

router.get('/tiers', tiersController.getAll);

// ROTAS GRUPOS
router.get('/gruposusuario', new ListGruposUsuarioController().handle);
router.get('/grupos', new ListGruposController().handle);
router.get('/grupos/:id', new ListGruposController().handle);
router.post('/grupos', new CreateGruposController().handle);
router.delete('/grupos/:id', new DeleteGruposController().handle);
router.patch('/grupos/:id', new UpdateGruposController().handle);

// -- ROTAS USER 
//router.post('/users', new CreateUserController().handle);
router.post('/session', new AuthUserController().handle);
router.get('/me', new DetailUserController().handle);
router.get('/usuario', userController.getAll);
router.get('/usuario/search', userController.getByCPF);
router.get('/usuario/related', userController.getrelated);
router.get('/usuario/related/:id', userController.getById);
router.patch('/usuario/related/:id', new UpdateRelatedUserController().handle);
router.get('/usuario/:id', userController.getById);
router.post('/usuario/', new CreateUserController().handle);
router.post('/usuario/related', new CreateRelatedUserController().handle);
router.patch('/usuario/:id', new UpdateUserController().handle);
router.delete('/usuario/:id', userController.delete);
router.delete('/usuario/related/:id', userController.delete);
router.get('/crypto/derive', crytoControler.derivekey);
// -- ROTAS CATEGORIA

router.post('/category', new AddCategoryController().handle);

router.get('/category', new ListCategoryController().handle);
router.get('/category/:id', new DetailCategoryController().handle);
router.delete('/category/:id', new DeleteCategoryController().handle);
router.patch('/category/:id', new UpdateCategoryController().handle);
router.get('/categorybyticket', new ListCategoryTicketController().handle)

const upload = uploadConfig.upload("uploads"); // returns a multer instance!
router.get('/product/status/:status', new ListProductsControllerStatus().handle);
router.get('/product/status/:status/:id', new GetProductController().handle);
router.post('/product/status/:status', upload.array('files'), new CreateProductController().handle);
router.delete('/product/status/:status/:id', new DeleteProductController().handle);
router.patch('/product/status/:status/:id', new UpdateProductController().handle);
router.patch('/product/:id', new UpdateProductController().handle);
router.get('/product', new ListProductsController().handle);
router.get('/product/:id', new GetProductController().handle);
router.delete('/product/:id', new DeleteProductController().handle);
router.post('/product', upload.array('files'), new CreateProductController().handle);
router.post('/product/mensagem', new CreateProductMensagemController().handle);

const uploadticket = uploadConfig.upload("uploadsticket"); // returns a multer instance!
router.get('/ticket/status/:status', new ListTicketControllerStatus().handle);
router.get('/ticket/status/:status/:id', new GetTicketController().handle);
router.post('/ticket/status/:status', upload.array('files'), new CreateTicketController().handle);
router.delete('/ticket/status/:status/:id', new DeleteTicketController().handle);
router.patch('/ticket/status/:status/:id', new UpdateTicketController().handle);
router.patch('/ticket/:id', new UpdateTicketController().handle);
router.get('/ticket', new ListTicketController().handle);
router.get('/ticket/related/status/:status', new ListTicketRelatedControllerStatus().handle);
router.delete('/ticket/related/status/:status/:id', new DeleteTicketController().handle);
router.get('/ticket/:id', new GetTicketController().handle);
router.delete('/ticket/:id', new DeleteTicketController().handle);
router.post('/ticket', uploadticket.array('files'), new CreateTicketController().handle);
router.post('/ticket/mensagem', new CreateTicketMensagemController().handle);
router.post('/ticket/close/:id', new PostTicketCloseController().handle);

router.get('/correios/cep', correiosController.getcep);
router.get('/correios/cotacao', correiosController.getcotacao);

router.post('/jobs/request', new AddJobController().handle)
router.get('/jobs/fetch/:id', new FetchJobController().handle)
router.get('/jobs/:id', new GetJobController().handle)
router.get('/jobs', new ListJobController().handle)
router.put('/jobs/update/:id', new UpdateJobController().handle)

router.get('/igpm', igpmController.getAll);

router.get('/category/products', new ListByCategoryController().handle);


// Menus
router.get('/menuacesso', new ListaMenuAcessoController().handle)

// funcionalidades

router.get('/Funcionalidades', new ListFuncionalidadesController().handle);
router.post('/Funcionalidades', new AddFuncionalidadessController().handle);
router.delete('/Funcionalidades', new DeleteFuncionalidadesController().handle);
router.put('/Funcionalidades', new UpdateFuncionalidadesController().handle);

router.get('/empresas/tasksrelated', empresasControllerController.getAllRelatedTasks);

router.post('/empresas/cnpj', empresasControllerController.getByCNPJ);
router.get('/empresas/related', empresasControllerController.getAllRelated);
router.delete('/empresas/related/:id', empresasControllerController.delete);
router.patch('/empresas/related/:id', empresasControllerController.patch);
router.get('/empresas/related/:id', empresasControllerController.getById);
router.post('/empresas/related', empresasControllerController.createrelated);
router.get('/empresas', empresasControllerController.getAll);
router.get('/empresas/:id', empresasControllerController.getById);
router.post('/empresa/add-usuario', empresasControllerController.addusuario);
router.post('/empresas', empresasControllerController.create);
router.delete('/empresas/:id', empresasControllerController.delete);
router.patch('/empresas/:id', empresasControllerController.patch);
router.get('/dashboard', dashboardController.getAll);
router.get('/dashboardcliente', dashboardController.getAllRelated);


router.get('/tipoempresas', tipompresasController.getAll);

router.get('/download/:filename', new DownloadController().handle);
router.get('/ticketdownload/:filename', new TicketDownloadController().handle);
router.get('/pdf/:id', pdfController.getById);



router.get('/llaves', llavesControler.getAll);
router.delete('/llaves/:id', llavesControler.delete);
router.patch('/llaves/:id', llavesControler.patch);
router.get('/llaves/:id', llavesControler.getById);
router.post('/llaves', llavesControler.create);
router.post('/llaves/calckcv', llavesControler.kcvcalc);
router.post('/llaves/component', llavesControler.addcomponent);

router.get('/emision/cardformats', cwAuthenticate, new AddCWController().handle);

router.get('/algoritmos', tipalgoritmosController.getAll);

router.get('/cmc', cmcControler.getAll);
router.get('/cmc/:id', cmcControler.getById);
router.patch('/cmc/:id', cmcControler.patch);
router.post('/cmc', cmcControler.create);
router.delete('/cmc7/:id', cmcControler.delete);

router.get('/printer', printerControler.getAll);
router.get('/printer/:id', printerControler.getById);
router.put('/printer/update/:id', printerControler.patch);
router.post('/printer', printerControler.create);
router.delete('/printer/:id', printerControler.delete);


export { router }