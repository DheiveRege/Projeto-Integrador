import { Router } from "express";
import { CarController } from "../controller/CarController";
import { validateMiddleware } from "../middlewares/validateMiddleware";
import { CreateCarDTO } from "../dtos";


const routes = Router();
const carController = new CarController();

routes.get('/car', carController.list);
routes.get('/car/:id', carController.show);
routes.post('/car', validateMiddleware(CreateCarDTO), carController.create);
routes.post('/car/:id', validateMiddleware(CreateCarDTO), carController.update);
routes.delete('/car/id', carController.delete);

export default routes;
