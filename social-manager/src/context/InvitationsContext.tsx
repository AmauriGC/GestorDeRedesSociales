"use client";
import { createContext, useContext, useState } from "react";
import { CAMPAIGN_INVITATIONS_INITIAL } from "@/data/mockData";
import type { CampaignInvitation, InvitationStatus } from "@/types";

interface InvitationsContextValue {
  invitations: CampaignInvitation[];
  sendInvitation: (inv: Omit<CampaignInvitation, "id" | "createdAt" | "respondedAt" | "status">) => void;
  respondInvitation: (id: string, accept: boolean) => void;
  getForUser: (userId: string) => CampaignInvitation[];
  getPendingForUser: (userId: string) => CampaignInvitation[];
  getSentByCampaign: (campaignId: string) => CampaignInvitation[];
}

const InvitationsContext = createContext<InvitationsContextValue | null>(null);

export function InvitationsProvider({ children }: { children: React.ReactNode }) {
  const [invitations, setInvitations] = useState<CampaignInvitation[]>(CAMPAIGN_INVITATIONS_INITIAL);

  const sendInvitation = (inv: Omit<CampaignInvitation, "id" | "createdAt" | "respondedAt" | "status">) => {
    const newInv: CampaignInvitation = {
      ...inv,
      id: `inv-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      status: "pending",
      createdAt: new Date().toISOString(),
      respondedAt: null,
    };
    setInvitations(prev => [...prev, newInv]);
  };

  const respondInvitation = (id: string, accept: boolean) => {
    setInvitations(prev => {
      const target = prev.find(i => i.id === id);
      if (!target) return prev;

      return prev.map(inv => {
        if (inv.id === id) {
          return { ...inv, status: accept ? "accepted" : "rejected" as InvitationStatus, respondedAt: new Date().toISOString() };
        }
        // Si aceptó un CM, marcar las demás invitaciones pendientes del mismo campaignId+role como "occupied"
        if (
          accept &&
          target.role === "community_manager" &&
          inv.campaignId === target.campaignId &&
          inv.role === "community_manager" &&
          inv.status === "pending"
        ) {
          return { ...inv, status: "occupied" as InvitationStatus };
        }
        return inv;
      });
    });
  };

  const getForUser = (userId: string) =>
    invitations.filter(i => i.toUserId === userId);

  const getPendingForUser = (userId: string) =>
    invitations.filter(i => i.toUserId === userId && i.status === "pending");

  const getSentByCampaign = (campaignId: string) =>
    invitations.filter(i => i.campaignId === campaignId);

  return (
    <InvitationsContext.Provider value={{ invitations, sendInvitation, respondInvitation, getForUser, getPendingForUser, getSentByCampaign }}>
      {children}
    </InvitationsContext.Provider>
  );
}

export function useInvitations() {
  const ctx = useContext(InvitationsContext);
  if (!ctx) throw new Error("useInvitations must be used within InvitationsProvider");
  return ctx;
}
