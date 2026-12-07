import React from "react";
import { Truck, ShoppingBag, Briefcase, Baby, Plane, Box, LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  "delivery-bags": Truck,
  "tote-bags": ShoppingBag,
  "lifestyle-bags": Briefcase,
  "kids-bags": Baby,
  inflight: Plane,
  storage: Box,
};

export const getCategoryIcon = (id: string, className = "w-8 h-8") => {
  const Icon = iconMap[id] || Box;
  return <Icon className={className} />;
};
