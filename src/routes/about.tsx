import { createFileRoute } from "@tanstack/react-router";
import { ProfessionalSite, profileHead } from "@/components/professional/ProfessionalSite";

export const Route = createFileRoute("/about")({ head: () => profileHead("about", "en"), component: AboutPage });
export function AboutPage() { return <ProfessionalSite page="about" />; }
