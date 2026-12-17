import { Router } from 'express';
import { UserController } from '../controller/UserController';
import { validateMiddleware } from '../middlewares/validateMiddleware';
import { CreateUserDTO, UpdateUserDTO } from '../dtos';

const   routes = Router();
const userController = new UserController();

// Rotas de Usuários
routes.get('/users', userController.list);          // Listar todos
routes.get('/users/:id', userController.show);      // Mostrar um
routes.post('/users', validateMiddleware(CreateUserDTO), userController.create);       // Criar
routes.patch('/users/:id', validateMiddleware(UpdateUserDTO), userController.update);  // Atualizar
routes.delete('/users/:id', userController.delete); // Deletar

export default routes;