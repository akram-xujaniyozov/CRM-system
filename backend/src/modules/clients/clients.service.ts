import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../database/prisma.service.js';
import { CreateClientDto } from './dto/create-client.dto.js';
import { UpdateClientDto } from './dto/update-client.dto.js';
import { QueryClientsDto } from './dto/query-clients.dto.js';

import { CurrentUser } from './entities/clients.entities.js';

@Injectable()
export class ClientsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateClientDto, user: CurrentUser) {
    return this.prisma.client.create({
      data: {
        fullName: dto.fullName,
        companyName: dto.companyName,
        phone: dto.phone,
        email: dto.email?.toLowerCase(),
        address: dto.address,
        description: dto.description,
        owner: {
          connect: { id: user.id },
        },
        createdBy: {
          connect: { id: user.id },
        },
      },
    });
  }

  async findAll(query: QueryClientsDto, user: CurrentUser) {
    const {
      q,
      sort = 'createdAt',
      order = 'desc',
      limit = 20,
      offset = 0,
    } = query;

    const where = {
      deletedAt: null,

      ...(user.role === 'MANAGER'
        ? {
            ownerId: user.id,
          }
        : {}),

      ...(q
        ? {
            OR: [
              { fullName: { contains: q, mode: 'insensitive' as const } },
              { phone: { contains: q } },
              { email: { contains: q, mode: 'insensitive' as const } },
              { companyName: { contains: q, mode: 'insensitive' as const } },
            ],
          }
        : {}),
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.client.findMany({
        where,
        orderBy: { [sort]: order },
        take: limit,
        skip: offset,
      }),
      this.prisma.client.count({ where }),
    ]);

    return {
      items,
      total,
      limit,
      offset,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string, user: CurrentUser) {
    const client = await this.prisma.client.findFirst({
      where: {
        id,
        deletedAt: null,

        ...(user.role === 'MANAGER'
          ? {
              ownerId: user.id,
            }
          : {}),
      },
    });

    if (!client) {
      throw new NotFoundException('Client not found');
    }

    return client;
  }

  async update(id: string, dto: UpdateClientDto, user: CurrentUser) {
    const client = await this.findOne(id, user);

    if (dto.ownerId && user.role !== 'ADMIN') {
      throw new ForbiddenException('Only admins can reassign a client');
    }

    if (dto.ownerId) {
      const manager = await this.prisma.user.findFirst({
        where: {
          id: dto.ownerId,
          role: 'MANAGER',
          isActive: true,
        },
        select: { id: true },
      });

      if (!manager) {
        throw new BadRequestException(
          'Selected manager is not active or does not exist',
        );
      }
    }

    const { ownerId, ...editableFields } = dto;

    return this.prisma.client.update({
      where: { id: client.id },
      data: {
        ...editableFields,
        ...(ownerId
          ? {
              owner: {
                connect: { id: ownerId },
              },
            }
          : {}),
        ...(dto.email ? { email: dto.email.toLowerCase() } : {}),
      },
    });
  }

  async remove(id: string, user: CurrentUser) {
    const client = await this.findOne(id, user);

    return this.prisma.client.update({
      where: { id: client.id },
      data: { deletedAt: new Date() },
    });
  }

  async restore(id: string) {
    const client = await this.prisma.client.findFirst({
      where: {
        id,
        deletedAt: { not: null },
      },
    });

    if (!client) {
      throw new NotFoundException('Deleted client not found');
    }

    return this.prisma.client.update({
      where: { id },
      data: { deletedAt: null },
    });
  }
}
