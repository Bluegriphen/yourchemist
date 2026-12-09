
import { StaticImageData } from "next/image";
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
  slug:string;
  description: string;
  image: string;
  prescriptionOnly?: boolean;
  saveAmount?: string;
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

export interface TreatmentLink {
  _key?: string;
  link?: string;
  label?: string;
  title?: string;
  href?: string;
  slug?: {
    _type: "slug";
    current: string;
  };
}

export interface Treatment {
  _id: string;
  title:string;
  id?: string | number;
  link?: string; 
  href?: string;
  img: string;
  links: TreatmentLink[];
}



export type MenuTabKey = 'nhs'|'everyday'|'lifestyle'

export interface conditionItem{
  id:string;
  title:string;
  description:string;
  image:StaticImageData| string;
  link:string;
}

export interface MenuCategory {
  id:string;
  title:string;
  conditions:conditionItem[]
}

export interface MenuSection{
  viewAllLink: string;
  defaultCategoryIndex?:number
  categories:MenuCategory[] 

}

export type MenuDataMap = Record<MenuTabKey, MenuSection>


export interface NavItem {
  label:string
  hasDropdown: boolean
  menuKey?: MenuTabKey
  href?:string
}


export interface ServiceCardProps {
  desription: string;
  _id:string;
  authorName:string;
  authorRole:string;
  avtar:string | StaticImageData;
  description:string;
}