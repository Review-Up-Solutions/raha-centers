import Hero from "./components/Home/Hero";
import AboutSection from "./components/Home/AboutSection";
import OffersSection from "./components/Home/OffersSection";
import TestimonialsSection from "./components/Home/TestimonialsSection";
import BranchesSection from "./components/Home/BranchesSection";
import BlogSection from "./components/Home/BlogSection";

export const metadata = {
  title: "مركز مساج رجالي بالرياض وحمام مغربي | مراكز الراحة",
  description:
    "مراكز الراحة للمساج الرجالي والحمام المغربي والعناية بالبشرة في الرياض. جلسات استرخاء احترافية بأعلى معايير النظافة والخصوصية. احجز موعدك الآن بسهولة.",
  keywords:
    "مراكز الراحة، سبا رجالي، مساج، حمام مغربي، عناية بالبشرة، استرخاء، الرياض، سبا الرياض",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "مركز مساج رجالي بالرياض وحمام مغربي | مراكز الراحة",
    description:
      "مراكز الراحة للمساج الرجالي والحمام المغربي والعناية بالبشرة في الرياض. جلسات استرخاء احترافية بأعلى معايير النظافة والخصوصية. احجز موعدك الآن بسهولة.",
    url: "/",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <OffersSection />
      <TestimonialsSection />
      <BranchesSection />
      {/* <BlogSection /> */}
    </>
  );
}
