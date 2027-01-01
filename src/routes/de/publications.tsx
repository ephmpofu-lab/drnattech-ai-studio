import { createFileRoute } from "@tanstack/react-router";
import { PublicationsPage } from "@/routes/publications";
import { profileHead } from "@/components/professional/ProfessionalSite";
export const Route = createFileRoute("/de/publications")({ head: () => profileHead("publications", "de"), component: PublicationsPage });
