import WhoAreWeContent from "../components/WhoAreWe/WhoAreWeContent";

export const metadata = {
  title: "من نحن | مراكز الراحة للمساج الرجالي بالرياض",
  description:
    "مراكز الراحة علامة سعودية متخصصة في المساج الرجالي والحمام المغربي والعناية بالبشرة في الرياض بخبرة تتجاوز 10 سنوات.",
  keywords: "من نحن، مراكز الراحة، سبا رجالي، مساج، عناية بالبشرة",
  alternates: {
    canonical: "/whoAreWe",
  },
  openGraph: {
    title: "من نحن | مراكز الراحة للمساج الرجالي بالرياض",
    description:
      "مراكز الراحة علامة سعودية متخصصة في المساج الرجالي والحمام المغربي والعناية بالبشرة في الرياض بخبرة تتجاوز 10 سنوات.",
    url: "/whoAreWe",
    type: "website",
  },
};

const page = () => {
  return <WhoAreWeContent />;
};

export default page;
