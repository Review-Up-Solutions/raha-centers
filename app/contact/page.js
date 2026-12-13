import ContactContent from "../components/Contact/ContactContent";

export const metadata = {
  title: "احجز مساج رجالي بالرياض | تواصل مع مراكز الراحة",
  description:
    "احجز جلستك الآن أو تواصل مع فروع مراكز الراحة في الرياض عبر الهاتف أو واتساب للاستفسار عن خدمات المساج والحمام المغربي والعروض.",
  keywords: "اتصل بنا، حجز موعد، استفسار، مراكز الراحة، سبا",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "احجز مساج رجالي بالرياض | تواصل مع مراكز الراحة",
    description:
      "احجز جلستك الآن أو تواصل مع فروع مراكز الراحة في الرياض عبر الهاتف أو واتساب للاستفسار عن خدمات المساج والحمام المغربي والعروض.",
    url: "/contact",
    type: "website",
  },
};

const page = () => {
  return <ContactContent />;
};

export default page;
