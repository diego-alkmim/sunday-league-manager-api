import { PrismaService } from '../prisma/prisma/prisma.service';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';
export declare class PlayersService {
    private prisma;
    constructor(prisma: PrismaService);
    list(teamId?: string): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        teamId: string;
        name: string;
        nickname: string | null;
        position: string;
        foot: string | null;
        number: number | null;
        createdAt: Date;
    }[]>;
    create(dto: CreatePlayerDto & {
        teamId: string;
    }): import("@prisma/client").Prisma.Prisma__PlayerClient<{
        id: string;
        teamId: string;
        name: string;
        nickname: string | null;
        position: string;
        foot: string | null;
        number: number | null;
        createdAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, dto: UpdatePlayerDto, teamId?: string): Promise<{
        id: string;
        teamId: string;
        name: string;
        nickname: string | null;
        position: string;
        foot: string | null;
        number: number | null;
        createdAt: Date;
    }>;
    delete(id: string, teamId?: string): Promise<{
        id: string;
        teamId: string;
        name: string;
        nickname: string | null;
        position: string;
        foot: string | null;
        number: number | null;
        createdAt: Date;
    }>;
    private assertOwnership;
}
