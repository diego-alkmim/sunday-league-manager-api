import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';

@Injectable()
export class TeamGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const teamId = req.user?.teamId;
    if (!teamId) {
      throw new ForbiddenException('Team not provided');
    }
    // opcional: injeta teamId no body se faltando
    if (req.body && typeof req.body === 'object' && !req.body.teamId) {
      req.body.teamId = teamId;
    }
    return true;
  }
}
