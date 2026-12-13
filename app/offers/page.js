import OffersContent from "../components/Offers/OffersContent";

export const metadata = {
  title: "عروض المساج والحمام المغربي للرجال | مراكز الراحة",
  description:
    "اطلع على عروض مراكز الراحة المتجددة على جلسات المساج الرجالي والحمام المغربي وباقات العناية بالبشرة في الرياض بأسعار تنافسية.",
  keywords:
    "عروض المساج، عروض الحمام المغربي، عروض سبا، اسعار المساج، عروض مراكز الراحة",
  alternates: {
    canonical: "/offers",
  },
  openGraph: {
    title: "عروض المساج والحمام المغربي للرجال | مراكز الراحة",
    description:
      "اطلع على عروض مراكز الراحة المتجددة على جلسات المساج الرجالي والحمام المغربي وباقات العناية بالبشرة في الرياض بأسعار تنافسية.",
    url: "/offers",
    type: "website",
  },
};

const page = () => {
  return <OffersContent />;
};

export default page;
