"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma/prisma.service");
let PlayersService = class PlayersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    list(teamId) {
        return this.prisma.player.findMany({
            where: teamId ? { teamId } : undefined,
            orderBy: { name: 'asc' },
        });
    }
    create(dto) {
        if (!dto.teamId)
            throw new common_1.ForbiddenException('Team not provided');
        return this.prisma.player.create({ data: dto });
    }
    async update(id, dto, teamId) {
        await this.assertOwnership(id, teamId);
        return this.prisma.player.update({ where: { id }, data: dto });
    }
    async delete(id, teamId) {
        await this.assertOwnership(id, teamId);
        return this.prisma.player.delete({ where: { id } });
    }
    async assertOwnership(playerId, teamId) {
        if (!teamId)
            throw new common_1.ForbiddenException('Team not provided');
        const player = await this.prisma.player.findUnique({ where: { id: playerId } });
        if (!player)
            throw new common_1.NotFoundException('Player not found');
        if (player.teamId !== teamId)
            throw new common_1.ForbiddenException('Not allowed');
    }
};
exports.PlayersService = PlayersService;
exports.PlayersService = PlayersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PlayersService);
//# sourceMappingURL=players.service.js.map