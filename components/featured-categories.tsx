import Link from "next/link";

const categories = [
  {
    title: "STREETWEAR",
    description: "Urban essentials for the modern rebel",
    href: "/search?q=streetwear",
  },
  {
    title: "ESSENTIALS",
    description: "Timeless pieces for everyday wear",
    href: "/search?q=essentials",
  },
  {
    title: "PREMIUM",
    description: "Luxury craftsmanship meets bold design",
    href: "/search?q=premium",
  },
];

export function FeaturedCategories() {
  return (
    <section className="bg-neutral-50 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold text-black md:text-5xl">
            EXPLORE <span className="text-red-600">COLLECTIONS</span>
          </h2>
          <p className="text-lg text-neutral-600">
            Curated styles for every occasion and attitude
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {categories.map((category, index) => (
            <Link
              key={category.title}
              href={category.href}
              className="group relative overflow-hidden bg-white p-8 transition-all hover:shadow-2xl"
            >
              {/* Red accent bar */}
              <div className="absolute left-0 top-0 h-1 w-0 bg-red-600 transition-all duration-300 group-hover:w-full"></div>

              {/* Content */}
              <div className="relative">
                <div className="mb-4 text-6xl font-bold text-neutral-100 transition-colors group-hover:text-red-50">
                  0{index + 1}
                </div>
                <h3 className="mb-2 text-2xl font-bold text-black transition-colors group-hover:text-red-600">
                  {category.title}
                </h3>
                <p className="mb-4 text-neutral-600">{category.description}</p>
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-black transition-colors group-hover:text-red-600">
                  Shop Now
                  <svg
                    className="h-4 w-4 transition-transform group-hover:translate-x-2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
