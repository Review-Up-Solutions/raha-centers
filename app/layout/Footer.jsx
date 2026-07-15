import Link from "next/link";

const Footer = () => {
  const services = [
    "المساج",
    "الحمام المغربي",
    "العناية بالقدمين واليدين",
    "العناية بالبشرة",
  ];

  const branches = [
    {
      name: "مركز مطل الواحه",
      address: "مطل الواحة - الحزم",
      phone: "059 209 89 44",
    },
    {
      name: "مركز عنوان الهداء",
      address: "عنوان الهدوء - طريق ديراب",
      phone: "055 052 14 99",
    },
    { name: "مركز المثلث الذهبي", address: "طويق", phone: "055 379 00 20" },
    { name: "معنى الراحة", address: "الموسى", phone: "059 209 89 44" },
    {
      name: "معالم الراحة",
      address: "طريق الامام مسلم",
      phone: "059 522 37 35",
    },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">عن مراكز الراحة</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              مراكز الراحة هي علامة تجارية سعودية حيث تلتقي تقاليد العناية
              الأصيلة بالفخامة الحديثة في المدن النابضة بالحياة. يوفر منتجعنا
              الصحي ملاذًًا هادئًا من المشهد الحضري الصاخب.
            </p>
            <p className="text-gray-300 text-sm mt-2">
              مراكز الراحة وجهتك المثالية للاسترخاء
            </p>
          </div>

          {/* Services Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">خدماتنا</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    href="/offers"
                    className="text-gray-300 hover:text-white transition text-sm">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">فروعنا</h3>
            <div className="space-y-3">
              {branches.map((branch, index) => (
                <div key={index} className="mb-3">
                  <h4 className="font-semibold mb-1 text-white">
                    {branch.name}
                  </h4>
                  <p className="text-gray-300 text-sm">{branch.address}</p>
                  <a
                    href={`tel:+966${branch.phone.replace(/^0/, "")}`}
                    className="text-gray-300 hover:text-white transition text-sm"
                    dir="ltr">
                    {branch.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">اتصل بنا</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="tel:+966592098944"
                  className="text-gray-300 hover:text-white transition"
                  dir="ltr">
                  +966 55 881 78 03
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <h4 className="font-semibold mb-2">السوشيال ميديا</h4>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary/80 transition"
                  aria-label="Facebook">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary/80 transition"
                  aria-label="TikTok">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24">
                    <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0115.54 3h-3.09v12.4a2.592 2.592 0 01-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 004.3 1.38V7.3s-1.88.09-3.24-1.48z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© مراكز الراحة {new Date().getFullYear()} - جميع الحقوق محفوظة</p>
          {/* <Link href={"https://portfoliio-omar-kamal.vercel.app/"} target="_blank">مع تحيات مطور الموقع عمر كمال</Link> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
