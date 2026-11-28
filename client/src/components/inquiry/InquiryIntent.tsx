"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";

interface InquiryIntentContextValue {
  selectedService: string;
  selectService: (service: string) => void;
}

const InquiryIntentContext =
  createContext<InquiryIntentContextValue | null>(null);

export function InquiryIntentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedService, setSelectedService] = useState("");

  const selectService = useCallback((service: string) => {
    setSelectedService(service);
    window.requestAnimationFrame(() => {
      document
        .getElementById("mulai-proyek")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  return (
    <InquiryIntentContext.Provider
      value={{ selectedService, selectService }}
    >
      {children}
    </InquiryIntentContext.Provider>
  );
}

export function useInquiryIntent(): InquiryIntentContextValue {
  const context = useContext(InquiryIntentContext);

  if (!context) {
    throw new Error(
      "useInquiryIntent must be used within InquiryIntentProvider",
    );
  }

  return context;
}

/**
 * For forms rendered outside the homepage intent provider (e.g. /start),
 * where the selection comes from URL search params instead.
 */
export function useInquiryIntentOptional(): InquiryIntentContextValue | null {
  return useContext(InquiryIntentContext);
}
