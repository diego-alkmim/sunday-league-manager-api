import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private users: UsersService, private jwt: JwtService) {}

  async signup(dto: SignupDto) {
    const existing = await this.users.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException('Email already in use');
    }
    // If teamId provided, user will join as member; else creates new team as owner
    if (!dto.teamId) {
      if (!dto.teamName) {
        throw new ConflictException('Team name is required for a new team');
      }
      const existingTeam = await this.users.findTeamByName(dto.teamName);
      if (existingTeam) {
        throw new ConflictException('Team name already in use');
      }
    }
    const hashed = await bcrypt.hash(dto.password, 10);
    let user;
    if (dto.teamId) {
      const team = await this.users.findTeamById(dto.teamId);
      if (!team) throw new ConflictException('Team not found');
      user = await this.users.createMember(dto.email, hashed, dto.teamId);
    } else {
      user = await this.users.createOwner(dto.email, hashed, dto.teamName as string);
    }
    const { primaryTeam, role } = this.resolveTeamAndRole(user);
    const accessToken = await this.signToken(user.id, user.email, primaryTeam?.id, role);
    return {
      accessToken,
      user: { id: user.id, email: user.email },
      team: primaryTeam ? { id: primaryTeam.id, name: primaryTeam.name } : null,
      role,
    };
  }

  async login(dto: LoginDto) {
    const user = await this.users.findByEmail(dto.email);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const valid = await bcrypt.compare(dto.password, user.password);
    if (!valid) throw new UnauthorizedException('Invalid credentials');
    const { primaryTeam, role } = this.resolveTeamAndRole(user);
    const accessToken = await this.signToken(user.id, user.email, primaryTeam?.id, role);
    return {
      accessToken,
      user: { id: user.id, email: user.email },
      team: primaryTeam ? { id: primaryTeam.id, name: primaryTeam.name } : null,
      role,
    };
  }

  private resolveTeamAndRole(user: any) {
    const primaryTeam = user.team ?? user.memberships?.[0]?.team ?? null;
    const membership = user.memberships?.find((m: any) => m.teamId === primaryTeam?.id);
    const role = membership?.role ?? (user.team ? 'owner' : 'member');
    return { primaryTeam, role };
  }

  private signToken(userId: string, email: string, teamId?: string, role?: string) {
    return this.jwt.signAsync({ sub: userId, email, teamId, role });
  }
}
