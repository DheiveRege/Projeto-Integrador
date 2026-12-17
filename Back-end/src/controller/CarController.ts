import { CarService } from "../Service/CarService";
import { Request, Response } from 'express';

const carService = new CarService();

export class CarController {
    async list(req: Request, res: Response) {
        try {
            return res.json(await carService.list());
        } catch {
            return res.status(500).json({ message: 'Internal server error' })
        }
    }
    async show(req: Request, res: Response) {
        try {
            return res.json(await carService.show(Number(req.params.id)))
        } catch (error: any) {
            if (error.message === 'Car is not found') {
                return res.status(404).json({ message: 'internal server error' })
            }
        }
    }

    async create(req: Request, res: Response) {
        const { name, license_plate, userId } = req.body;

        const car = await carService.create(name, license_plate, Number(userId))

        return res.status(201).json(car);
    }

    async update(req: Request, res: Response) {
        const { name, license_plate } = req.body;

        const car = await carService.update(
            Number(req.params.id),
            name,
            license_plate
        );

        return res.json(car);
    }

    async delete(req: Request, res: Response) {
        await carService.delete(Number(req.params.id));

        return res.status(204).send()
    }

}