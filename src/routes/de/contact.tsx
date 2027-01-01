import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/routes/contact";
import { profileHead } from "@/components/professional/ProfessionalSite";
export const Route = createFileRoute("/de/contact")({ head: () => profileHead("contact", "de"), component: ContactPage });
