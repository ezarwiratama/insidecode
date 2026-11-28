export type ProjectCategory =
  | "UMKM_WEB"
  | "CUSTOM_SYSTEM"
  | "IOT_DASHBOARD";

export type ProjectFilter = "ALL" | ProjectCategory;

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  clientType: string;
  summary: string;
  problem: string;
  solution: string;
  result?: string;
  techStack: string[];
  liveDemoUrl: string;
  featured: boolean;
  displayOrder: number;
  createdAt: string;
}

export interface ServicePackage {
  id: string;
  code: string;
  name: string;
  tagline: string;
  targetMarket: string;
  startingPrice: string;
  deliveryTime: string;
  features: string[];
  isHighlighted: boolean;
  displayOrder: number;
}

export interface InquiryPayload {
  clientName: string;
  businessName: string;
  whatsapp: string;
  serviceCategory: string;
  budgetRange: string;
  projectBrief: string;
}

export interface InquiryResponse {
  status: "success";
  message: string;
  data: InquiryPayload & {
    id: string;
    status: string;
    createdAt: string;
  };
  whatsappMessage: string;
  whatsappHandoffUrl: string;
}

export interface ApiListResponse<T> {
  status: "success";
  data: T[];
  meta: {
    count: number;
    category?: ProjectFilter;
  };
}

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  UMKM_WEB: "Web UMKM",
  CUSTOM_SYSTEM: "Custom System",
  IOT_DASHBOARD: "IoT Dashboard",
};

export const PROJECT_FILTERS: {
  value: ProjectFilter;
  label: string;
}[] = [
  { value: "ALL", label: "Semua" },
  { value: "UMKM_WEB", label: "Web UMKM" },
  { value: "CUSTOM_SYSTEM", label: "Custom System" },
  { value: "IOT_DASHBOARD", label: "IoT Dashboard" },
];
