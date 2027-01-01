import { createFileRoute } from "@tanstack/react-router";
import { ProfessionalSite, profileHead } from "@/components/professional/ProfessionalSite";
import { published } from "@/components/professional/publications";

export const Route = createFileRoute("/publications")({ head: () => profileHead("publications", "en"), component: PublicationsPage });
export function PublicationsPage() { return <ProfessionalSite page="publications" publications={published} />; }
