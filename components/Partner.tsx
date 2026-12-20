import { Reveal } from "./Reveal";
import { PartnerForm } from "./PartnerForm";

export function Partner() {
  return (
    <section id="partner" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-28 sm:py-40">
      <Reveal><PartnerForm /></Reveal>
    </section>
  );
}
