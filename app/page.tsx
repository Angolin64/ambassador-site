import Hero from "@/components/home/Hero";
import ClientLogos from "@/components/home/ClientLogos";
import PainPoints from "@/components/home/PainPoints";
import ServicesOverview from "@/components/home/ServicesOverview";
import Testimonials from "@/components/home/Testimonials";
import OtherClients from "@/components/home/OtherClients";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <PainPoints />
      <ServicesOverview />
      <Testimonials />
      <OtherClients />
      <FinalCTA />
    </>
  );
}
