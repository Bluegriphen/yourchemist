export interface ServiceItem {
    id: string;
  badge: string;
  title: string;
  description: string;
  href: string;
  variant: "green" | "slate";
  isNhs?: boolean;
}