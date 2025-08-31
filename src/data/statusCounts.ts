import { campaigns } from "./campaigns";

export type StatusKey = "all" | "draft" | "scheduled" | "sent";

export const statusCounts: Record<StatusKey, number> = campaigns.reduce(
  (acc, item) => {
    acc.all += 1;
    if (item.status.toLowerCase() === "sent") acc.sent += 1;
    if (item.status.toLowerCase() === "scheduled") acc.scheduled += 1;
    if (item.status.toLowerCase() === "draft") acc.draft += 1;
    return acc;
  },
  { all: 0, draft: 0, scheduled: 0, sent: 0 }
);
