/** Pragmatic types for strangler meta ports (SurvivorGame / engine graph). */
// any: full graph typed when GameSession facade replaces window.SurvivorGame
export type GameHost = any;
export type PlayerHost = any;
export type EnemyHost = any;
export type SgGraph = Record<string, any>;
export type AnyRecord = Record<string, any>;
/** Cast unknown/strict indexed values during legacy port. */
export const asAny = (value: unknown): any => value as any;