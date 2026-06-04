"use client";
import { createContext, useContext, useState } from "react";
import { CAMPAIGNS } from "@/data/mockData";
import type { Campaign } from "@/types";

interface CampaignsContextValue {
  campaigns: Campaign[];
  addCampaign: (c: Campaign) => void;
}

const CampaignsContext = createContext<CampaignsContextValue | null>(null);

export function CampaignsProvider({ children }: { children: React.ReactNode }) {
  const [campaigns, setCampaigns] = useState<Campaign[]>([...CAMPAIGNS]);

  const addCampaign = (c: Campaign) => setCampaigns(prev => [c, ...prev]);

  return (
    <CampaignsContext.Provider value={{ campaigns, addCampaign }}>
      {children}
    </CampaignsContext.Provider>
  );
}

export function useCampaigns() {
  const ctx = useContext(CampaignsContext);
  if (!ctx) throw new Error("useCampaigns must be used within CampaignsProvider");
  return ctx;
}
