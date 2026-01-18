import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';

import { CreateUserDto } from '../dto/user/dto/create-user.dto';
import { UserDto } from '../dto/user/dto/user.dto';

import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiResponse({ status: 200, type: UserDto })
  @Get('list')
  getUserList() {
    return this.userService.getUserList();
  }

  @ApiResponse({ status: 201, type: CreateUserDto })
  @Post('create')
  createUser(@Body() dto: CreateUserDto) {
    return this.userService.createUser(dto);
  }
}
