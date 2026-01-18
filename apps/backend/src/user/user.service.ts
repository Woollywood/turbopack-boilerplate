import { Injectable } from '@nestjs/common';

import { CreateUserDto } from '../dto/user/dto/create-user.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private readonly prismaService: PrismaService) {}

  getUserList() {
    return this.prismaService.user.findMany();
  }

  createUser(dto: CreateUserDto) {
    return this.prismaService.user.create({ data: dto });
  }
}
