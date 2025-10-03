import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class PersonService {
  async create(data: {
    name: string;
    dateBirth: Date;
    email: string;
    age: string;
    cpf: string;
    city: string;
    state: string;
  }) {
    return prisma.person.create({ data });
  }

  async findAll() {
    return prisma.person.findMany();
  }

  async findOne(id: number) {
    return prisma.person.findUnique({ where: { id } });
  }

  async update(
    id: number,
    data: Partial<{
      name: string;
      dateBirth: Date;
      city: string;
      state: string;
    }>,
  ) {
    return prisma.person.update({ where: { id }, data });
  }

  async remove(id: number) {
    return prisma.person.delete({ where: { id } });
  }
}
