import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/routes/about";
import { profileHead } from "@/components/professional/ProfessionalSite";
export const Route = createFileRoute("/de/about")({ head: () => profileHead("about", "de"), component: AboutPage });
