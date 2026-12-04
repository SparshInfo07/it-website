import React from "react";
import { CORE_SERVICES, CORE_SERVICE_PAGES, type CoreServiceId } from "@/data/coreServices";
import type { CoreServicePageData, CoreServiceSummary } from "@/data/coreServices";
import DesignHeroPoster from "@/components/Organisms/design/DesignHeroPoster";
import UiUxRailSection from "@/components/Organisms/design/UiUxRailSection";
import AppTabsSection from "@/components/Organisms/design/AppTabsSection";
import WebsiteTourSection from "@/components/Organisms/design/WebsiteTourSection";
import AiFlowSection from "@/components/Organisms/design/AiFlowSection";
import PackagesSwitcherSection from "@/components/Organisms/design/PackagesSwitcherSection";
import IndustriesBentoSection from "@/components/Organisms/design/IndustriesBentoSection";
import ProcessOrbitSection from "@/components/Organisms/design/ProcessOrbitSection";
import CtaFloatingSection from "@/components/Organisms/design/CtaFloatingSection";
import "@/components/Organisms/design/design-page.css";

type ServiceSection = React.ComponentType<{ service: CoreServiceSummary; detail: CoreServicePageData }>;

/** Each core service gets its own section design. */
const SERVICE_SECTIONS: Record<CoreServiceId, ServiceSection> = {
  "ui-ux": UiUxRailSection,
  app: AppTabsSection,
  website: WebsiteTourSection,
  ai: AiFlowSection,
};

export default function DesignPage() {
  return (
      <div className="dz-page min-h-screen">
        {/* 01 · Hero */}
        <DesignHeroPoster />

          {/* 02–05 · Core services */ }
          {
            CORE_SERVICES.map((service) => {
              const Section = SERVICE_SECTIONS[service.id];
              return <Section key={service.id} service={service} detail={CORE_SERVICE_PAGES[service.id]} />;
            })
          }

              {/* 06 · Packages */}
              <PackagesSwitcherSection />

          {/* 07 · Industries */ }
          <IndustriesBentoSection />

              {/* 08 · How we work */}
              <ProcessOrbitSection />

          {/* 09 · Closing banner */ }
          <CtaFloatingSection />
    </div>
      );
}
