
import { Router } from "express";
import { IncidentController } from "../controller/IncidentsController";
import { validateMiddleware } from "../middlewares/validateMiddleware";
import { CreateIncidentDTO } from "../dtos";

const routes = Router();
const incidentController = new IncidentController();

routes.get('/incident', incidentController.list);
routes.get('/incident/:id', incidentController.show);
routes.post('/incident', validateMiddleware(CreateIncidentDTO), incidentController.create);
routes.put('/incident/:id', incidentController.update);
routes.delete('/incident/:id', incidentController.delete);

export default routes;
