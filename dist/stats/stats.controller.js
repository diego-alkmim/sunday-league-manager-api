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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatsController = void 0;
const common_1 = require("@nestjs/common");
const stats_service_1 = require("./stats.service");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const swagger_1 = require("@nestjs/swagger");
const user_decorator_1 = require("../common/decorators/user.decorator");
let StatsController = class StatsController {
    statsService;
    constructor(statsService) {
        this.statsService = statsService;
    }
    topScorers(user, competitionId, year) {
        const teamId = user?.teamId;
        if (!teamId)
            throw new common_1.BadRequestException('User has no team');
        return this.statsService.topScorers(teamId, competitionId, year ? Number(year) : undefined);
    }
    topAssists(user, competitionId, year) {
        const teamId = user?.teamId;
        if (!teamId)
            throw new common_1.BadRequestException('User has no team');
        return this.statsService.topAssists(teamId, competitionId, year ? Number(year) : undefined);
    }
    cards(user, competitionId, year) {
        const teamId = user?.teamId;
        if (!teamId)
            throw new common_1.BadRequestException('User has no team');
        return this.statsService.cards(teamId, competitionId, year ? Number(year) : undefined);
    }
    player(id) {
        return this.statsService.playerDetail(id);
    }
    teamCompetition(teamId, competitionId) {
        return this.statsService.teamOverview(teamId, competitionId);
    }
    teamOverview(teamId) {
        return this.statsService.teamOverview(teamId);
    }
};
exports.StatsController = StatsController;
__decorate([
    (0, common_1.Get)('top-scorers'),
    __param(0, (0, user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('competitionId')),
    __param(2, (0, common_1.Query)('year')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], StatsController.prototype, "topScorers", null);
__decorate([
    (0, common_1.Get)('top-assists'),
    __param(0, (0, user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('competitionId')),
    __param(2, (0, common_1.Query)('year')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], StatsController.prototype, "topAssists", null);
__decorate([
    (0, common_1.Get)('cards'),
    __param(0, (0, user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('competitionId')),
    __param(2, (0, common_1.Query)('year')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], StatsController.prototype, "cards", null);
__decorate([
    (0, common_1.Get)('player/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], StatsController.prototype, "player", null);
__decorate([
    (0, common_1.Get)('team/:teamId/competition/:competitionId'),
    __param(0, (0, common_1.Param)('teamId')),
    __param(1, (0, common_1.Param)('competitionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], StatsController.prototype, "teamCompetition", null);
__decorate([
    (0, common_1.Get)('team/:teamId/overview'),
    __param(0, (0, common_1.Param)('teamId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], StatsController.prototype, "teamOverview", null);
exports.StatsController = StatsController = __decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiTags)('stats'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('stats'),
    __metadata("design:paramtypes", [stats_service_1.StatsService])
], StatsController);
//# sourceMappingURL=stats.controller.js.map