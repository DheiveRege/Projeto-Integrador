
import { IncidentService } from "../Service/IncidentService";
import { Request, Response } from 'express';
import { AppError } from "../errors";

const incidentService = new IncidentService();

export class IncidentController {

    async list(req: Request, res: Response) {
        try {
            return res.json(await incidentService.list());
        } catch {
            return res.status(500).json({ message: 'Internal server error' });
        }
    }

    async show(req: Request, res: Response) {
        try {
            return res.json(
                await incidentService.show(Number(req.params.id))
            );
        } catch (error) {
            if (error instanceof AppError) {
                return res.status(error.statusCode).json({
                    message: error.message
                });
            }

            return res.status(500).json({ message: 'Internal server error' });
        }
    }

    async create(req: Request, res: Response) {
        try {
            const { data, userId } = req.body;

            const incident = await incidentService.create(
                data,
                Number(userId)
            );

            return res.status(201).json(incident);
        } catch (error) {
            if (error instanceof AppError) {
                return res.status(error.statusCode).json({
                    message: error.message
                });
            }

            return res.status(500).json({ message: 'Internal server error' });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const { data } = req.body;

            const incident = await incidentService.update(
                Number(req.params.id),
                data
            );

            return res.json(incident);
        } catch (error) {
            if (error instanceof AppError) {
                return res.status(error.statusCode).json({
                    message: error.message
                });
            }

            return res.status(500).json({ message: 'Internal server error' });
        }
    }

    async delete(req: Request, res: Response) {
        try {
            await incidentService.delete(Number(req.params.id));

            return res.status(204).send();
        } catch (error) {
            if (error instanceof AppError) {
                return res.status(error.statusCode).json({
                    message: error.message
                });
            }

            return res.status(500).json({ message: 'Internal server error' });
        }
    }
}
