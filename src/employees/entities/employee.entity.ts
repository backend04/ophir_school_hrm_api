import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('employees')
export class Employee {
    @PrimaryGeneratedColumn({ type: 'bigint' })
    id: number;

    @Column({ name: 'user_id', unique: true })
    userId: number;

    @Column()
    fullName: string;

    @Column({ nullable: false })
    phone: string;

    @Column({ nullable: false })
    department: string;

    @Column({ nullable: false })
    position: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
