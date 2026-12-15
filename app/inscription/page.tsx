import AuthForm from "@/components/AuthForm";
export const metadata = { title: "Liste d’attente — HookLab" };
export default function Page() {
  return <AuthForm title="Rejoins la liste d’attente" cta="Rejoindre la liste" endpoint="/api/waitlist" done="C’est noté. On t’écrit dès que HookLab est ouvert." />;
}
