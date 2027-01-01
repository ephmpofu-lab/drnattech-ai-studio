import { createFileRoute } from "@tanstack/react-router";
import { ProfessionalSite, profileHead } from "@/components/professional/ProfessionalSite";

export const Route = createFileRoute("/contact")({ head: () => profileHead("contact", "en"), component: ContactPage });
export function ContactPage() { return <ProfessionalSite page="contact" />; }
