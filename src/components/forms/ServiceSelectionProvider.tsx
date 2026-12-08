"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type ServiceSelection = { selectedService: string; selectService: (service: string) => void };
const ServiceSelectionContext = createContext<ServiceSelection | null>(null);

export function ServiceSelectionProvider({ children }: { children: ReactNode }) {
  const [selectedService, selectService] = useState("");
  const value = useMemo(() => ({ selectedService, selectService }), [selectedService]);
  return <ServiceSelectionContext.Provider value={value}>{children}</ServiceSelectionContext.Provider>;
}

export function useServiceSelection() {
  const context = useContext(ServiceSelectionContext);
  if (!context) throw new Error("useServiceSelection must be used inside ServiceSelectionProvider.");
  return context;
}
