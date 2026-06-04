"use client";
import { useCurrentUser } from "@/context/UserContext";
import { DashboardAdmin }    from "@/modules/dashboard/components/DashboardAdmin";
import { DashboardCM }       from "@/modules/dashboard/components/DashboardCM";
import { DashboardDesigner } from "@/modules/dashboard/components/DashboardDesigner";
import { DashboardClient }   from "@/modules/dashboard/components/DashboardClient";

export default function DashboardPage() {
  const user = useCurrentUser();

  const firstName = user.name.split(" ")[0];

  const views: Record<string, React.ReactNode> = {
    admin:             <DashboardAdmin />,
    community_manager: <DashboardCM user={user} />,
    designer:          <DashboardDesigner user={user} />,
    client:            <DashboardClient user={user} />,
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#2D2635] font-[family-name:var(--font-serif)]">
          Hola, {firstName} 👋
        </h2>
        <p className="text-sm text-[#7B7490] mt-1 font-[family-name:var(--font-ibm-mono)]">
          {new Date().toLocaleDateString("es-MX", { dateStyle: "long" })}
        </p>
      </div>

      {views[user.role]}
    </div>
  );
}
