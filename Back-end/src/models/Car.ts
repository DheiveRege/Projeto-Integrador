import { Column, Entity, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./User";


@Entity("cars")
export class Car {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({ length: 100, nullable: false })
    name: string;
    @Column({ length: 20, nullable: false })
    license_plate: String

    @ManyToOne(() => User, user => user.cars)
    users: User
}


