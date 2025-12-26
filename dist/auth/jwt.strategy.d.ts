export type JwtPayload = {
    sub: string;
    email: string;
    teamId?: string;
};
declare const JwtStrategy_base: new (...args: any) => any;
export declare class JwtStrategy extends JwtStrategy_base {
    constructor();
    validate(payload: JwtPayload): Promise<{
        userId: string;
        email: string;
        teamId: string | undefined;
    }>;
}
export {};
