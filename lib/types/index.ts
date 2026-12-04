import Link from "next/link";

export interface ServiceItem {
    id: string;
  badge: string;
  title: string;
  description: string;
  href: string;
  variant: "green" | "slate";
  isNhs?: boolean;
}

export interface BlogPost {
  _id:string
  title:string
  slug:string
  category:string
  author:string
  publishedAt:string
  mainImage?:{
    alt?:string
    asset:{
      _ref:string
      _type:string
    }
  }
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  prescriptionOnly?: boolean;
  saveAmount?: string;
  rating: number;
  reviewCount: number;
  price: number;
  originalPrice?: number;
  unitInfo: string;
}


export interface HeroCardProps  {
  badgeText: string;
   title: string;
   description: string;
   href?: React.ComponentProps<typeof Link>['href'];
   icon?: React.ReactNode;
   iconClassName?: string;
   className?: string;
}


export interface FaqItem {
  _id:string;
  question:string;
  answer:string;
}

export interface StatusCardProps {
  icon: React.ReactNode;
  value:string;
  label:string;
}