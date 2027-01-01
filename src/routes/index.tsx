import { createFileRoute } from "@tanstack/react-router";
import { ProfessionalSite, profileHead } from "@/components/professional/ProfessionalSite";

export const Route = createFileRoute("/")({ head: () => profileHead("home", "en"), component: Home });
export function Home() { return <ProfessionalSite page="home" />; }
