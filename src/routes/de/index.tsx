import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/routes/index";
import { profileHead } from "@/components/professional/ProfessionalSite";
export const Route = createFileRoute("/de/")({ head: () => profileHead("home", "de"), component: Home });
