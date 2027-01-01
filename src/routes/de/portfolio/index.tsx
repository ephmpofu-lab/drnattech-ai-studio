import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/routes/portfolio/index";
import { profileHead } from "@/components/professional/ProfessionalSite";
export const Route = createFileRoute("/de/portfolio/")({ head: () => profileHead("portfolio", "de"), component: PortfolioPage });
