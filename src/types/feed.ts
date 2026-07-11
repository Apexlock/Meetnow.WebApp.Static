import type { Moment } from "./moment";
import type { Intent } from "./intent";
import type { Business } from "./business";

export type FeedItem =
  | { kind: "moment"; data: Moment }
  | { kind: "intent"; data: Intent }
  | { kind: "business"; data: Business };
