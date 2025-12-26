"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamGuard = void 0;
const common_1 = require("@nestjs/common");
let TeamGuard = class TeamGuard {
    canActivate(context) {
        const req = context.switchToHttp().getRequest();
        const teamId = req.user?.teamId;
        if (!teamId) {
            throw new common_1.ForbiddenException('Team not provided');
        }
        if (req.body && typeof req.body === 'object' && !req.body.teamId) {
            req.body.teamId = teamId;
        }
        return true;
    }
};
exports.TeamGuard = TeamGuard;
exports.TeamGuard = TeamGuard = __decorate([
    (0, common_1.Injectable)()
], TeamGuard);
//# sourceMappingURL=team.guard.js.map