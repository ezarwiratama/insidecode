export type ProjectCategory =
  | "UMKM_WEB"
  | "CUSTOM_SYSTEM"
  | "IOT_DASHBOARD";

export type ProjectStatus = "KONSEP" | "KRU" | "KLIEN";

export type ProjectFilter = "ALL" | ProjectCategory;

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  status: ProjectStatus;
  clientType: string;
  builtBy?: string;
  year?: number;
  summary: string;
  problem: string;
  solution: string;
  result?: string;
  techStack: string[];
  liveUrl?: string;
  screenshot?: string;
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
  packageCode?: string;
  source?: string;
  estimatedBudget?: string;
}

export interface Faq {
  id: string;
  category: string;
  question: string;
  answer: string;
  displayOrder: number;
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
    category?: string;
  };
}

export interface ApiItemResponse<T> {
  status: "success";
  data: T;
}

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  UMKM_WEB: "Web UMKM",
  CUSTOM_SYSTEM: "Custom System",
  IOT_DASHBOARD: "IoT Dashboard",
};

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  KONSEP: "Proyek Konsep",
  KRU: "Proyek Kru",
  KLIEN: "Proyek Klien",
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
