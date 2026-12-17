import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./User";

@Entity('incidents')
export class Incidents {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({ length: 255, nullable: false })
    data: String;

    @ManyToOne(() => User, user => user.cars)
    users: User
}