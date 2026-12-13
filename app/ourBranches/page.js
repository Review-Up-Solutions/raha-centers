import OurBranchesSection from "../components/OurBranches/OurBranchesSection";

export const metadata = {
  title: "فروع مراكز الراحة للمساج الرجالي في الرياض",
  description:
    "تعرف على فروع مراكز الراحة للمساج الرجالي والحمام المغربي في الرياض، مع العناوين وأرقام التواصل وساعات العمل ومواقع الخرائط لحجز أقرب فرع إليك.",
  keywords:
    "فروع مراكز الراحة، سبا رجالي الرياض، مساج الرياض، عناوين مراكز الراحة، حجز مساج",
  alternates: {
    canonical: "/ourBranches",
  },
  openGraph: {
    title: "فروع مراكز الراحة للمساج الرجالي في الرياض",
    description:
      "تعرف على فروع مراكز الراحة للمساج الرجالي والحمام المغربي في الرياض، مع العناوين وأرقام التواصل وساعات العمل ومواقع الخرائط لحجز أقرب فرع إليك.",
    url: "/ourBranches",
    type: "website",
  },
};

const page = () => {
  return (
    <>
      <OurBranchesSection />
    </>
  );
};

export default page;
