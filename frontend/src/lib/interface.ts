export interface LoginInterface {
  name: string;
  role: string;
  access: string;
  email: string;
  password: string;
}

export interface CollectionInterface {
  _id?: string | undefined;
  name: string;
  slug: string;
  image?: string;
  description?: string;
  fullDescription?: string;
  features?: string;
  specs?: string;
  engineeringImage?: string;
  seoTitle: string;
  seoDescription: string;
  seoContent: string;
  isLive?: boolean;
}

export interface QueryInterface {
  _id?: string;
  company: string;
  message: string;
  timeline: string;
  priority: "New" | "Low" | "Medium" | "High";
  contacted: boolean | null;
  name: string;
  email: string;
  phone: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BlogInterface {
  _id?: string;
  title: string;
  slug?: string;
  status?: "Draft" | "Scheduled" | "Published";
  author?: string;
  excerpt?: string;
  content?: string;
  seoTitle?: string;
  seoDescription?: string;
  image?: string;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}
