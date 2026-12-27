import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Belief, Problems, Method, Work, Future, Writing, Footer } from "@/components/Sections";
import { Partner } from "@/components/Partner";
import { Motion } from "@/components/Motion";
import { MobileBar } from "@/components/MobileBar";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Belief />
        <Problems />
        <Method />
        <Work />
        <Future />
        <Partner />
        <Writing />
      </main>
      <Footer />
      <MobileBar />
      <Motion />
    </>
  );
}
