import { AppDataSource } from '../config/dataSource';
import { BadRequestError, ConflictError, NotFound } from '../errors';
import { Car } from '../models/Car';
import { User } from '../models/User';

const carRepository = AppDataSource.getRepository(Car);
const userRepository = AppDataSource.getRepository(User);

export class CarService {
    async list() {
        return carRepository.find({
            relations: { users: true },
            order: { id: 'ASC' }
        });
    }

    async show(id: number) {
        const car = await carRepository.findOne({
            where: { id },
            relations: { users: true }
        });
        if (!car) {
            throw new NotFound('Car is not found');
        }
        return car;
    }

    async create(name: string, license_plate: string, userId: number) {
        if (!name || !license_plate || !userId) {
            throw new BadRequestError('Name, license plate and userId are required');
        }

        const user = await userRepository.findOneBy({ id: userId });
        if (!user) {
            throw new NotFound('User is not found');
        }

        const exists = await carRepository.findOneBy({ license_plate });
        if (exists) {
            throw new ConflictError('License plate already in use');
        }

        const car = carRepository.create({
            name,
            license_plate,
            users: user
        });
        await carRepository.save(car);

        return car;
    }

    async update(id: number, name?: string, license_plate?: string) {
        const car = await carRepository.findOneBy({ id });
        if (!car) {
            throw new NotFound('Car is not found');
        }

        if (name) {
            car.name = name;
        }
        if (license_plate) {
            const exists = await carRepository.findOneBy({ license_plate });
            if (exists && exists.id !== car.id) {
                throw new ConflictError('License plate already in use');
            }
            car.license_plate = license_plate;
        }
        await carRepository.save(car);

        return car;
    }

    async delete(id: number) {
        const car = await carRepository.findOneBy({ id });
        if (!car) {
            throw new NotFound('Car is not found');
        }
        await carRepository.remove(car);
    }
}