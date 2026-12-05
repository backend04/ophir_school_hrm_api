import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Controller('/api/employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Post('CreateEmployee')
  create(@Body() dto: CreateEmployeeDto) {
    return this.employeesService.create(dto);
  }

  @Get('GetAllEmployee')
  findAll() {
    return this.employeesService.GetAll();
  }

  @Get('GetEmployeeById/:id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.employeesService.edit(id);
  }

  @Patch('UpdateEmployee/:id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEmployeeDto,
  ) {
    return this.employeesService.update(id, dto);
  }

  @Delete('DeleteEmployee/:id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.employeesService.remove(id);
  }
}