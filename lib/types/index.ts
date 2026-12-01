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