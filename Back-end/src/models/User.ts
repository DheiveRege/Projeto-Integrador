import { Column, Entity, ManyToMany, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Car } from "./Car";
import { Incidents } from "./incident";


@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id: number;
  @Column({ length: 100, nullable: false })
  name: string;
  @Column({ length: 100, nullable: false, unique: true })
  email: string;
  @Column({ length: 255, nullable: false })
  password: string;

  @ManyToMany(() => Car, car => car.users)
  cars: Car[];

  @ManyToMany(() => Incidents, incidents => incidents.users)
  incidents: Incidents[];
}


