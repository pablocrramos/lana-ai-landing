import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Problems } from "@/components/sections/Problems";
import { Approach } from "@/components/sections/Approach";
import { About } from "@/components/sections/About";
import { CtaWaitlist } from "@/components/sections/CtaWaitlist";
import { Footer } from "@/components/sections/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problems />
        <Approach />
        <About />
        <CtaWaitlist />
      </main>
      <Footer />
    </>
  );
}
