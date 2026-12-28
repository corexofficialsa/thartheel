import Link from "next/link";
import { ArrowRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow, HalfSymbol, WaveDivider } from "@/components/brand/brand-elements";
import { CONTACT_EMAIL, LOCATION, PHONES, WEBSITE, telHref } from "@/lib/site";
import { Reveal } from "./reveal";

// "Work with us" from the brochure. It runs straight into the navy footer.
export function CtaSection() {
  return (
    <section id="contact" className="relative scroll-mt-20">
      <WaveDivider className="text-navy" />
      <div className="relative overflow-hidden bg-navy text-white">
        <HalfSymbol />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pt-16 pb-12 md:grid-cols-[1.2fr_0.8fr] md:gap-16 md:px-6 md:pt-20">
          <Reveal>
            <Eyebrow onDark>Work with us</Eyebrow>
            <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]">Join us as a student, a partner or a supporter</h2>
            <p className="mt-4 max-w-[52ch] leading-relaxed text-light-blue">
              We welcome learners, parents, sponsors and Qur&apos;anic initiatives. Registration takes a few minutes, and
              an admin reviews every new account.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                className="h-11 rounded-xl bg-white px-6 text-base text-navy hover:bg-pale-blue"
                nativeButton={false}
                render={<Link href="/register/student" />}
              >
                Register as a student <ArrowRight className="size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 rounded-xl border-white/30 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white"
                nativeButton={false}
                render={<Link href="/register/teacher" />}
              >
                Register as a teacher
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="space-y-4 rounded-2xl border border-white/15 p-6 text-sm">
              {PHONES.map((phone) => (
                <li key={phone}>
                  <a href={telHref(phone)} className="flex items-center gap-3 transition-colors hover:text-light-blue">
                    <Phone className="size-4 text-light-blue" strokeWidth={1.5} />
                    <span dir="ltr" className="tabular-nums">{phone}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 transition-colors hover:text-light-blue">
                  <Mail className="size-4 text-light-blue" strokeWidth={1.5} />
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="size-4 text-light-blue" strokeWidth={1.5} />
                {WEBSITE}
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="size-4 text-light-blue" strokeWidth={1.5} />
                {LOCATION}
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
