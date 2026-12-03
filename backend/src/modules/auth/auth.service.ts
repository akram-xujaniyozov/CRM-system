import {
  Injectable,
  UnauthorizedException,
  HttpException,
  HttpStatus,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { hash, verify } from 'argon2';
import { createHash, randomUUID } from 'node:crypto';
import { PrismaService } from '../../database/prisma.service.js';
import { JwtPayload, AuthUser } from './entities/auth.entities.js';
import { getPermissionsByRole } from './constants/permissions.js';

@Injectable()
export class AuthService {
  private readonly refreshExpiresIn = 7 * 24 * 60 * 60 * 1000;
  private readonly maxLoginAttempts = 5;
  private readonly lockDuration = 15 * 60 * 1000;

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  private async createTokens(user: { id: string; tokenVersion: number }) {
    const payload = {
      sub: user.id,
      tv: user.tokenVersion,
      jti: randomUUID(),
    };

    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.getOrThrow<string>('JWT_ACCESS_SECRET'),
      expiresIn: '15m',
    });

    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
      expiresIn: '7d',
    });

    await this.prisma.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash: this.hashToken(refreshToken),
        expiresAt: new Date(Date.now() + this.refreshExpiresIn),
      },
    });

    return { accessToken, refreshToken };
  }

  private async registerFailedLogin(email: string) {
    const existing = await this.prisma.loginAttempt.findUnique({
      where: { email },
    });

    const now = new Date();
    const isPreviousLockExpired =
      existing?.lockedUntil && existing.lockedUntil <= now;

    const attempt = await this.prisma.loginAttempt.upsert({
      where: { email },
      create: {
        email,
        failedAttempts: 1,
        lastFailedAt: now,
      },
      update: {
        failedAttempts: isPreviousLockExpired ? 1 : { increment: 1 },
        lastFailedAt: now,
        lockedUntil: null,
      },
    });

    if (attempt.failedAttempts >= this.maxLoginAttempts) {
      await this.prisma.loginAttempt.update({
        where: { email },
        data: {
          lockedUntil: new Date(now.getTime() + this.lockDuration),
        },
      });
    }
  }

  async login(email: string, password: string) {
    const normalizedEmail = email.toLowerCase().trim();

    const loginAttempt = await this.prisma.loginAttempt.findUnique({
      where: { email: normalizedEmail },
    });

    if (loginAttempt?.lockedUntil && loginAttempt.lockedUntil > new Date()) {
      throw new HttpException(
        'Too many failed attempts. Try again later.',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    const user = await this.prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    const isPasswordValid =
      user && user.isActive ? await verify(user.passwordHash, password) : false;

    if (!user || !user.isActive || !isPasswordValid) {
      await this.registerFailedLogin(normalizedEmail);
      throw new UnauthorizedException('Invalid email or password');
    }

    await this.prisma.loginAttempt.deleteMany({
      where: { email: normalizedEmail },
    });

    const tokens = await this.createTokens({
      id: user.id,
      tokenVersion: user.tokenVersion,
    });

    return {
      ...tokens,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        mustChangePassword: user.mustChangePassword,
        permissions: getPermissionsByRole(user.role),
      },
    };
  }

  async refresh(refreshToken: string) {
    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token is required');
    }

    let payload: JwtPayload;

    try {
      payload = await this.jwtService.verifyAsync<JwtPayload>(refreshToken, {
        secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
      });
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const tokenHash = this.hashToken(refreshToken);

    const storedToken = await this.prisma.refreshToken.findUnique({
      where: { tokenHash },
      include: { user: true },
    });

    if (
      !storedToken ||
      storedToken.revokedAt ||
      storedToken.expiresAt <= new Date() ||
      !storedToken.user.isActive ||
      storedToken.user.tokenVersion !== payload.tv ||
      storedToken.user.id !== payload.sub
    ) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const user = storedToken.user;

    const newPayload: JwtPayload = {
      sub: user.id,
      tv: user.tokenVersion,
    };

    const accessToken = await this.jwtService.signAsync(newPayload, {
      secret: this.configService.getOrThrow<string>('JWT_ACCESS_SECRET'),
      expiresIn: '15m',
    });

    const newRefreshToken = await this.jwtService.signAsync(newPayload, {
      secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
      expiresIn: '7d',
    });

    const now = new Date();

    // Eski tokenni bir marta ishlatishga ruxsat beramiz.
    const result = await this.prisma.$transaction(async (tx) => {
      const revoked = await tx.refreshToken.updateMany({
        where: {
          id: storedToken.id,
          revokedAt: null,
          expiresAt: { gt: now },
        },
        data: { revokedAt: now },
      });

      if (revoked.count !== 1) {
        return false;
      }

      await tx.refreshToken.create({
        data: {
          userId: user.id,
          tokenHash: this.hashToken(newRefreshToken),
          expiresAt: new Date(now.getTime() + this.refreshExpiresIn),
        },
      });

      return true;
    });

    if (!result) {
      throw new UnauthorizedException('Refresh token already used');
    }

    return { accessToken, refreshToken: newRefreshToken };
  }

  async logout(refreshToken?: string) {
    if (refreshToken) {
      await this.prisma.refreshToken.updateMany({
        where: {
          tokenHash: this.hashToken(refreshToken),
          revokedAt: null,
        },
        data: { revokedAt: new Date() },
      });
    }

    return { message: 'Logged out successfully' };
  }

  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException();
    }

    const isPasswordValid = await verify(user.passwordHash, currentPassword);

    if (!isPasswordValid) {
      throw new BadRequestException('Current password is incorrect');
    }

    if (currentPassword === newPassword) {
      throw new BadRequestException(
        'New password must be different from current password',
      );
    }

    const passwordHash = await hash(newPassword);

    const updatedUser = await this.prisma.$transaction(async (tx) => {
      const updated = await tx.user.update({
        where: { id: userId },
        data: {
          passwordHash,
          mustChangePassword: false,
          tokenVersion: { increment: 1 },
        },
      });

      await tx.refreshToken.updateMany({
        where: {
          userId,
          revokedAt: null,
        },
        data: { revokedAt: new Date() },
      });

      return updated;
    });

    const tokens = await this.createTokens(updatedUser);

    return {
      message: 'Password changed successfully',
      ...tokens,
    };
  }
}
