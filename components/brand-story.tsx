export function BrandStory() {
  return (
    <section className="bg-black px-4 py-20 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {/* Left Column */}
          <div className="flex flex-col justify-center">
            <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              WHERE <span className="text-red-600">PASSION</span> MEETS FASHION
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-neutral-300">
              We believe clothing is more than fabric—it's a statement, an
              attitude, a way of life. Every piece is crafted with precision and
              designed for those who dare to stand out.
            </p>
            <p className="text-lg leading-relaxed text-neutral-300">
              From the streets to the runway, our collections embody the spirit
              of modern rebellion and timeless elegance.
            </p>
          </div>

          {/* Right Column - Stats */}
          <div className="grid grid-cols-2 gap-8">
            <div className="border-l-4 border-red-600 pl-6">
              <div className="mb-2 text-5xl font-bold text-white">10K+</div>
              <div className="text-sm uppercase tracking-wider text-neutral-400">
                Happy Customers
              </div>
            </div>
            <div className="border-l-4 border-red-600 pl-6">
              <div className="mb-2 text-5xl font-bold text-white">500+</div>
              <div className="text-sm uppercase tracking-wider text-neutral-400">
                Unique Designs
              </div>
            </div>
            <div className="border-l-4 border-red-600 pl-6">
              <div className="mb-2 text-5xl font-bold text-white">50+</div>
              <div className="text-sm uppercase tracking-wider text-neutral-400">
                Countries Worldwide
              </div>
            </div>
            <div className="border-l-4 border-red-600 pl-6">
              <div className="mb-2 text-5xl font-bold text-white">100%</div>
              <div className="text-sm uppercase tracking-wider text-neutral-400">
                Quality Guaranteed
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
