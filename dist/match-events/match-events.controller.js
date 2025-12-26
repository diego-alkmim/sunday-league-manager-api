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
exports.MatchEventsController = void 0;
const common_1 = require("@nestjs/common");
const match_events_service_1 = require("./match-events.service");
const create_match_event_dto_1 = require("./dto/create-match-event.dto");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const user_decorator_1 = require("../common/decorators/user.decorator");
const team_guard_1 = require("../common/guards/team.guard");
const swagger_1 = require("@nestjs/swagger");
let MatchEventsController = class MatchEventsController {
    matchEventsService;
    constructor(matchEventsService) {
        this.matchEventsService = matchEventsService;
    }
    findByMatch(matchId, user) {
        return this.matchEventsService.listByMatch(matchId, user?.teamId);
    }
    create(matchId, dto, user) {
        return this.matchEventsService.create(matchId, dto, user?.teamId);
    }
};
exports.MatchEventsController = MatchEventsController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Param)('matchId')),
    __param(1, (0, user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], MatchEventsController.prototype, "findByMatch", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Param)('matchId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_match_event_dto_1.CreateMatchEventDto, Object]),
    __metadata("design:returntype", void 0)
], MatchEventsController.prototype, "create", null);
exports.MatchEventsController = MatchEventsController = __decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiTags)('match-events'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, team_guard_1.TeamGuard),
    (0, common_1.Controller)('matches/:matchId/events'),
    __metadata("design:paramtypes", [match_events_service_1.MatchEventsService])
], MatchEventsController);
//# sourceMappingURL=match-events.controller.js.map