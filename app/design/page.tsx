import type { Metadata } from "next";
import DesignPage from "@/components/Pages/DesignPage";
import { getMetatags } from "@/utils/seo.utils";

export async function generateMetadata(): Promise<Metadata> {
  return getMetatags(
    {
      slug: "",
      title: "Services | Sparsh IT — UI/UX Design, App, Website & AI Development",
      description:
        "Explore all services provided by Sparsh IT: UI/UX Design, App Development, Website Development, and AI & Intelligence.",
    },
    "https://design.sparshit.com",
  );
}

export default function DesignRoutePage() {
  return <DesignPage />;
}
