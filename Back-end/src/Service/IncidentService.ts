
import { AppDataSource } from '../config/dataSource';
import { BadRequestError, NotFound } from '../errors';
import { Incidents } from '../models/incident';
import { User } from '../models/User';

const incidentRepository = AppDataSource.getRepository(Incidents);
const userRepository = AppDataSource.getRepository(User);

export class IncidentService {

    async list() {
        return incidentRepository.find({
            relations: { users: true },
            order: { id: 'ASC' }
        });
    }

    async show(id: number) {
        const incident = await incidentRepository.findOne({
            where: { id },
            relations: { users: true }
        });

        if (!incident) {
            throw new NotFound('Incident is not found');
        }

        return incident;
    }

    async create(data: string, userId: number) {
        if (!data || !userId) {
            throw new BadRequestError('Data and userId are required');
        }

        const user = await userRepository.findOneBy({ id: userId });

        if (!user) {
            throw new NotFound('User is not found');
        }

        const incident = incidentRepository.create({
            data,
            users: user
        });

        await incidentRepository.save(incident);

        return incident;
    }

    async update(id: number, data?: string) {
        const incident = await incidentRepository.findOneBy({ id });

        if (!incident) {
            throw new NotFound('Incident is not found');
        }

        if (data !== undefined) {
            incident.data = data;
        }

        await incidentRepository.save(incident);

        return incident;
    }

    async delete(id: number) {
        const incident = await incidentRepository.findOneBy({ id });

        if (!incident) {
            throw new NotFound('Incident is not found');
        }

        await incidentRepository.remove(incident);
    }
}
