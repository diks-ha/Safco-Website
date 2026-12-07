import {
  HiArchiveBox,
  HiChatBubbleLeftRight,
  HiDocumentText,
  HiQueueList,
  HiRectangleStack,
  HiSquares2X2,
} from 'react-icons/hi2'
import { RiSeoFill } from 'react-icons/ri'
import { TbSeo } from 'react-icons/tb'

export const navigationItems = [
  { id: 'dashboard', href:"/", label: 'Dashboard', icon: HiSquares2X2 },
  { id: 'collections',href:"/collections", label: 'Collections', icon: HiRectangleStack },
  { id: 'products',href:"/products", label: 'Products', icon: HiArchiveBox },
  { id: 'queries',href:"/queries", label: 'Queries', icon: HiChatBubbleLeftRight },
  { id: 'blogs',href:"/blogs", label: 'Blogs', icon: HiDocumentText },
  { id: 'seo',href:"/seo", label: 'SEO', icon: RiSeoFill },
]

export const initialProducts = [
  {
    id: 'prod-1',
    name: 'Eco Laptop Sleeve',
    sku: 'ECO-LAP-110',
    collection: 'Corporate Essentials',
    stock: 0,
    price: 899,
    isLive: false,
  },
  {
    id: 'prod-2',
    name: 'Canvas Shopper Pro',
    sku: 'ECO-SHP-204',
    collection: 'Retail Carry',
    stock: 0,
    price: 499,
    isLive: false,
  },
  {
    id: 'prod-3',
    name: 'Travel Utility Duffel',
    sku: 'ECO-TRV-315',
    collection: 'Travel Edit',
    stock: 0,
    price: 1299,
    isLive: false,
  },
  {
    id: 'prod-4',
    name: 'Recycled Promo Tote',
    sku: 'ECO-PRM-406',
    collection: 'Event Merch',
    stock: 0,
    price: 349,
    isLive: false,
  },
]

export const buyerQueries = [
  {
    brand: 'Urban Crate',
    requirement: 'Custom laptop bags for 5,000 employees',
    timeline: 'May 12, 2026',
    priority: 'High',
  },
  {
    brand: 'Kite & Co.',
    requirement: 'Event welcome kits with printed tote bags',
    timeline: 'May 18, 2026',
    priority: 'Medium',
  },
  {
    brand: 'Nordpack',
    requirement: 'Retail canvas shopper with private label tags',
    timeline: 'May 25, 2026',
    priority: 'New',
  },
]

export const initialBlogPosts = [
  {
    id: 'blog-1',
    title: 'How to choose the right MOQ for custom bag orders',
    status: 'Scheduled',
    author: 'Content Team',
    excerpt: '',
    content: '',
    seoTitle: '',
    seoDescription: '',
    images: [],
  },
  {
    id: 'blog-2',
    title: 'Top sustainable materials for premium gifting bags',
    status: 'Draft',
    author: 'Admin',
    excerpt: '',
    content: '',
    seoTitle: '',
    seoDescription: '',
    images: [],
  },
  {
    id: 'blog-3',
    title: 'Why collection-led merchandising improves catalog conversion',
    status: 'Published',
    author: 'Marketing',
    excerpt: '',
    content: '',
    seoTitle: '',
    seoDescription: '',
    images: [],
  },
]

export const admins = [
  { name: 'Admin Desk', role: 'Super Admin', access: 'Full access' },
  { name: 'Catalog Team', role: 'Catalog Manager', access: 'Products and collections' },
  { name: 'Content Team', role: 'Editor', access: 'Blogs and SEO content' },
]
