import { PrismaService } from '../prisma/prisma/prisma.service';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    findByEmail(email: string): import("@prisma/client").Prisma.Prisma__UserClient<({
        team: {
            id: string;
            name: string;
            ownerId: string;
            createdAt: Date;
        } | null;
        memberships: ({
            team: {
                id: string;
                name: string;
                ownerId: string;
                createdAt: Date;
            };
        } & {
            id: string;
            teamId: string;
            userId: string;
            role: string;
            createdAt: Date;
        })[];
    } & {
        id: string;
        email: string;
        password: string;
        createdAt: Date;
    }) | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    findTeamByName(name: string): import("@prisma/client").Prisma.Prisma__TeamClient<{
        id: string;
        name: string;
        ownerId: string;
        createdAt: Date;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    findTeamById(id: string): import("@prisma/client").Prisma.Prisma__TeamClient<{
        id: string;
        name: string;
        ownerId: string;
        createdAt: Date;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    createOwner(email: string, password: string, teamName: string): Promise<{
        team: {
            id: string;
            name: string;
            ownerId: string;
            createdAt: Date;
        } | null;
    } & {
        id: string;
        email: string;
        password: string;
        createdAt: Date;
    }>;
    createMember(email: string, password: string, teamId: string): Promise<({
        memberships: ({
            team: {
                id: string;
                name: string;
                ownerId: string;
                createdAt: Date;
            };
        } & {
            id: string;
            teamId: string;
            userId: string;
            role: string;
            createdAt: Date;
        })[];
    } & {
        id: string;
        email: string;
        password: string;
        createdAt: Date;
    }) | null>;
}
