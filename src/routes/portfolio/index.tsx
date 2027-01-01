import { createFileRoute } from "@tanstack/react-router";
import { ProfessionalSite, profileHead } from "@/components/professional/ProfessionalSite";

export const Route = createFileRoute("/portfolio/")({ head: () => profileHead("portfolio", "en"), component: PortfolioPage });
export function PortfolioPage() { return <ProfessionalSite page="portfolio" />; }
