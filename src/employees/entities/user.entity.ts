import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true, nullable: true })
  email?: string;

  @Column({ name: 'email_verified_at', type: 'timestamp', nullable: true })
  emailVerifiedAt?: Date;

  @Column({ name: 'password', type: 'varchar', length: 255, nullable: false })
  password: string;

  @Column({ name: 'remember_token', type: 'varchar', length: 100, nullable: true })
  rememberToken?: string;

  @Column({ name: 'phone_no', type: 'varchar', length: 255, unique: true, nullable: false })
  phoneNo: string;

  @Column({ name: 'short_name', type: 'varchar', length: 255, nullable: false })
  shortName: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  role: string;

  @Column({ type: 'varchar', length: 255, default: 'active', nullable: true })
  status?: string;

  @Column({ name: 'resigned_note', type: 'text', nullable: true })
  resignedNote?: string;

  @Column({ name: 'resignation_date', type: 'date', nullable: true })
  resignationDate?: string;

  @Column({ name: 'last_working_date', type: 'date', nullable: true })
  lastWorkingDate?: string;

  @Column({ name: 'approved_by', type: 'varchar', length: 255, nullable: true })
  approvedBy?: string;

  @Column({ name: 'reset_date', type: 'date', nullable: true })
  resetDate?: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}