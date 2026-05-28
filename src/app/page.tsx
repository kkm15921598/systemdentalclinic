import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Doctors from "@/components/Doctors";
import OneDayImplant from "@/components/OneDayImplant";
import DigitalSystem from "@/components/DigitalSystem";
import BeforeAfter from "@/components/BeforeAfter";
import EventConsult from "@/components/EventConsult";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Doctors />
        <OneDayImplant />
        <DigitalSystem />
        <BeforeAfter />
        <EventConsult />
        <Footer />
      </main>
    </>
  );
}
