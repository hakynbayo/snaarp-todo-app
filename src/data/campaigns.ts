export interface Campaign {
  name: string;
  date: string;
  sentSchedule: string;
  openRate: string;
  clickRate: string;
  status: "Sent" | "Draft" | "Scheduled";
}

export const campaigns: Campaign[] = [
  {
    name: "Flash Friday Deals",
    date: "May 26, 2025",
    sentSchedule: "38%",
    openRate: "14%",
    clickRate: "22%",
    status: "Sent",
  },
  {
    name: "Re-Engagement Drip",
    date: "May 26, 2025",
    sentSchedule: "38%",
    openRate: "14%",
    clickRate: "22%",
    status: "Scheduled",
  },
  {
    name: "Headline Subject A/B",
    date: "May 26, 2025",
    sentSchedule: "38%",
    openRate: "14%",
    clickRate: "22%",
    status: "Sent",
  },
  {
    name: "VIP Early Access",
    date: "May 26, 2025",
    sentSchedule: "38%",
    openRate: "14%",
    clickRate: "22%",
    status: "Draft",
  },
  {
    name: "Welcome Series Onboarding",
    date: "May 26, 2025",
    sentSchedule: "38%",
    openRate: "14%",
    clickRate: "22%",
    status: "Sent",
  },
  {
    name: "Early Access: Smart Templates",
    date: "May 26, 2025",
    sentSchedule: "38%",
    openRate: "14%",
    clickRate: "22%",
    status: "Sent",
  },
  {
    name: "Memorial Day Flash Sale",
    date: "June 14, 2025",
    sentSchedule: "42%",
    openRate: "19%",
    clickRate: "25%",
    status: "Scheduled",
  },
  {
    name: "Customer Spotlight: Success Story",
    date: "June 15, 2025",
    sentSchedule: "35%",
    openRate: "11%",
    clickRate: "20%",
    status: "Draft",
  },
  {
    name: "Webinar Reminder: AI Tools",
    date: "June 18, 2025",
    sentSchedule: "50%",
    openRate: "22%",
    clickRate: "30%",
    status: "Sent",
  },
  {
    name: "Weekly Tips: Boost Your Reach",
    date: "June 20, 2025",
    sentSchedule: "45%",
    openRate: "18%",
    clickRate: "28%",
    status: "Scheduled",
  },
];
