import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { DoctorsExperience } from "@/components/DoctorsExperience";
import { ShowcaseSlider } from "@/components/ShowcaseSlider";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { Locations } from "@/components/Locations";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Credentials } from "@/components/Credentials";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <DoctorsExperience />
        <ShowcaseSlider />
        <Services />
        <Process />
        <About />
        <Testimonials />
        <Locations />
        <FAQ />
        <Contact />
        <Credentials />
      </main>
      <Footer />
    </>
  );
}
