import { StateUpdateOptions as RequiredStateUpdateOptions } from "@termivault/state";

export * from "@termivault/state";
export { ActiveUserAccessor } from "@termivault/state-internal";

export type StateUpdateOptions<T, TCombine> = Partial<RequiredStateUpdateOptions<T, TCombine>>;
