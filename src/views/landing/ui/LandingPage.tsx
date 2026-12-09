import Opening from "@/widgets/intro/ui/Opening";
import { getTeamMembers } from "@/entities/teamMember/api/getTeamMembers";
import HeroSection from "@/widgets/hero/ui/HeroSection";
import AboutSection from "@/widgets/about/ui/AboutSection";
import ValuesSection from "@/widgets/values/ui/ValuesSection";
import TeamSection from "@/widgets/team/ui/TeamSection";
import WorkSection from "@/widgets/work/ui/WorkSection";
import ContactSection from "@/widgets/contact/ui/ContactSection";
import Footer from "@/widgets/footer/ui/Footer";

/* The page, in the order the design file lays it out. Everything here is a
   server component except the two that need state — the values list and the
   contact form — so what reaches the browser is finished HTML with the team
   already in it.

   Every section holds at least a full screen and centres what it contains,
   so the page reads as one screen at a time rather than as blocks of wildly
   different height — About was 318px against Work's 3200. It is a minimum,
   not a height: Work is three stills stacked and is meant to run long, and
   the team grid grows with the roster.

   The footer is the one part not in the Figma file — it comes from a
   separate reference the team supplied.

   The intro belongs to this page rather than the layout — the opening is
   for arriving at the landing, and any other route the site grows would
   otherwise replay it. It sits outside <main> because it is a cover over
   the page, not part of the document's content, and it carries the site's
   top logo once it has docked. */
export default async function LandingPage() {
  /* Read the roster once and hand the same result to both consumers. The
     intro needs every avatar URL, including members behind inactive tabs,
     while the team section needs the member records themselves. */
  const members = await getTeamMembers();
  const memberImages = members.map((member) => member.avatarUrl).filter(Boolean);

  return (
    <>
      {/* The field behind the page and the cover over it, and the timing that
          binds them: black until the field has painted, then the opening. */}
      <Opening imageSources={memberImages} />
      <main className="flex w-full flex-col items-stretch">
        <HeroSection />
        <AboutSection />
        <ValuesSection />
        <TeamSection members={members} />
        <WorkSection />
        <ContactSection />
      </main>
      {/* Outside <main>: it is the page furniture, not the page. */}
      <Footer />
    </>
  );
}
