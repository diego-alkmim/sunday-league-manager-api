import { CanActivate, ExecutionContext } from '@nestjs/common';
export declare class TeamGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean;
}
