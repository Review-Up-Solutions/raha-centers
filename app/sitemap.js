const BASE_URL = "https://www.rahacenters.com";

export default function sitemap() {
  const routes = [
    "",
    "/whoAreWe",
    "/about",
    "/offers",
    "/ourBranches",
    "/contact",
    "/blog",
    "/blog/massage-specialist-riyadh",
    "/blog/pedicure-benefits-men",
    "/blog/moroccan-bath-benefits-men",
  ];
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${BASE_URL}${route || "/"}`,
    lastModified,
  }));
}
