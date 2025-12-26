import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private users;
    private jwt;
    constructor(users: UsersService, jwt: JwtService);
    signup(dto: SignupDto): Promise<{
        accessToken: string;
        user: {
            id: any;
            email: any;
        };
        team: {
            id: any;
            name: any;
        } | null;
        role: any;
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        user: {
            id: string;
            email: string;
        };
        team: {
            id: any;
            name: any;
        } | null;
        role: any;
    }>;
    private resolveTeamAndRole;
    private signToken;
}
