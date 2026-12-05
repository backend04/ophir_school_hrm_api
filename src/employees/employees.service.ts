import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { Employee } from './entities/employee.entity';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee) 
    private readonly employeeRepo: Repository<Employee>,

    @InjectRepository(User, 'systemUsersConn') 
    private readonly userRepo: Repository<User>,
  ) {}

  async create(dto: CreateEmployeeDto) {
    const existingUser = await this.userRepo.findOne({
      where: { phoneNo: dto.phoneNo },
    });
    if (existingUser) {
      throw new ConflictException('Email already exists in system_users');
    }

    const hashedPassword = await bcrypt.hash('12345678', 8);
         
    const userEntity = this.userRepo.create({
      name: dto.name ?? dto.fullName,
      email: dto.email,
      password: hashedPassword,
      phoneNo: dto.phoneNo,
      shortName: dto.shortName,
      role: dto.role ?? 'employee',
      status: dto.status ?? 'active',
    });
    const savedUser = await this.userRepo.save(userEntity);

    try {
      const employeeEntity = this.employeeRepo.create({
        userId: savedUser.id,
        fullName: dto.fullName,
        phone: dto.phone,
        department: dto.department,
        position: dto.position,
      });
      const savedEmployee = await this.employeeRepo.save(employeeEntity);

      return {
        ...savedEmployee,
        user: {
          id: savedUser.id,
          name: savedUser.name,
          email: savedUser.email,
          phoneNo: savedUser.phoneNo,
          shortName: savedUser.shortName,
          role: savedUser.role,
          status: savedUser.status,
        },
      };
    } catch (error) {
      await this.userRepo.delete({ id: savedUser.id });
      throw error;
    }
  }

  async GetAll() {
    const employees = await this.employeeRepo.find({
      order: { id: 'ASC' },
    });

    const users = await this.userRepo.find();
    const userMap = new Map<number, User>(
      users.map((u) => [Number(u.id), u]),
    );

    return employees.map((emp) => {
      const u = userMap.get(Number(emp.userId));

      if (!u) {
        return {
          ...emp,
          user: null,
        };
      }

      return {
        ...emp,
        user: {
          id: u.id,
          name: u.name,
          email: u.email,
          phoneNo: u.phoneNo,
          shortName: u.shortName,
          role: u.role,
          status: u.status,
        },
      };
    });
  }

  // READ ONE BY ID
  async edit(id: number) {
    const employee = await this.employeeRepo.findOne({ where: { id } });
    if (!employee) {
      throw new NotFoundException(`Employee #${id} not found`);
    }

    const user = await this.userRepo.findOne({
      where: { id: employee.userId },
    });

    return {
      ...employee,
      user: user
        ? {
            id: user.id,
            name: user.name,
            email: user.email,
            phoneNo: user.phoneNo,
            shortName: user.shortName,
            role: user.role,
            status: user.status,
          }
        : null,
    };
  }

  // UPDATE
  async update(id: number, dto: UpdateEmployeeDto) {
    const employee = await this.employeeRepo.findOne({ where: { id } });
    if (!employee) {
      throw new NotFoundException(`Employee #${id} not found`);
    }

    const user = await this.userRepo.findOne({
      where: { id: employee.userId },
    });
    if (user) {
      if (dto.name !== undefined) user.name = dto.name;
      if (dto.phoneNo !== undefined) user.phoneNo = dto.phoneNo;
      if (dto.role !== undefined) user.role = dto.role;
      await this.userRepo.save(user);
    }
    if (dto.fullName !== undefined) employee.fullName = dto.fullName;
    if (dto.phone !== undefined) employee.phone = dto.phone;
    if (dto.department !== undefined) employee.department = dto.department;
    if (dto.position !== undefined) employee.position = dto.position;
    const updateEmployee = await this.employeeRepo.save(employee);
    return updateEmployee;
  }

  // DELETE
  async remove(id: number) {
    const employee = await this.employeeRepo.findOne({ where: { id } });
    if (!employee) {
      throw new NotFoundException(`Employee #${id} not found`);
    }

    await this.employeeRepo.delete({ id: employee.id });
    await this.userRepo.delete({ id: employee.userId });

    return {
      message: `Employee #${id} and user #${employee.userId} deleted successfully`,
    };
  }
}