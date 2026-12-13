import AboutContent from "../components/About/AboutContent";

export const metadata = {
  title: "خدمات المساج الرجالي والحمام المغربي | مراكز الراحة",
  description:
    "استكشف خدمات مراكز الراحة للرجال في الرياض: المساج الاسترخائي والعلاجي، الحمام المغربي، العناية بالبشرة والقدمين بأيدي مختصين محترفين.",
  keywords: "خدمات المساج، الحمام المغربي، العناية بالبشرة، بديكير، سبا",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "خدمات المساج الرجالي والحمام المغربي | مراكز الراحة",
    description:
      "استكشف خدمات مراكز الراحة للرجال في الرياض: المساج الاسترخائي والعلاجي، الحمام المغربي، العناية بالبشرة والقدمين بأيدي مختصين محترفين.",
    url: "/about",
    type: "website",
  },
};

const page = () => {
  return <AboutContent />;
};

export default page;
