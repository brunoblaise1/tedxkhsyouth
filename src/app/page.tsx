import { EventTheme } from "@/components/event-theme";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { Navbar } from "@/components/navbar";


export default function Home() {
  return (
    <main className="min-h-screen  text-white relative">
      <Navbar />
      <HeroSection />
      <EventTheme />
      <Footer /> 
    </main>
  );
}
