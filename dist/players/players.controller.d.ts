import { PlayersService } from './players.service';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';
export declare class PlayersController {
    private readonly playersService;
    constructor(playersService: PlayersService);
    findAll(teamId: string | undefined, user: any): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        teamId: string;
        name: string;
        nickname: string | null;
        position: string;
        foot: string | null;
        number: number | null;
        createdAt: Date;
    }[]>;
    create(dto: CreatePlayerDto, user: any): import("@prisma/client").Prisma.Prisma__PlayerClient<{
        id: string;
        teamId: string;
        name: string;
        nickname: string | null;
        position: string;
        foot: string | null;
        number: number | null;
        createdAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, dto: UpdatePlayerDto, user: any): Promise<{
        id: string;
        teamId: string;
        name: string;
        nickname: string | null;
        position: string;
        foot: string | null;
        number: number | null;
        createdAt: Date;
    }>;
    remove(id: string, user: any): Promise<{
        id: string;
        teamId: string;
        name: string;
        nickname: string | null;
        position: string;
        foot: string | null;
        number: number | null;
        createdAt: Date;
    }>;
}
