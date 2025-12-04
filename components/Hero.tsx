// components/Hero.tsx
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-red-50 to-[#FFF9F5]">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 py-10 md:flex-row md:py-16">
        <div className="flex-1 space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-red-500">
            Fresh from the field
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 md:text-4xl">
            Sweet, sun-ripened strawberries for your next day out.
          </h1>
          <p className="max-w-md text-stone-700">
            Visit Sunny Acres for pick-your-own strawberries, homemade jams, and
            a cozy farm cafe that’s perfect for families and friends.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/visit"
              className="rounded-full bg-red-600 px-5 py-2 text-sm font-medium text-white shadow-md hover:bg-red-700 transition-colors"
            >
              Plan your visit
            </Link>
            <Link
              href="/products"
              className="rounded-full border border-red-300 px-5 py-2 text-sm font-medium text-red-700 hover:bg-red-50 transition-colors"
            >
              Explore our products
            </Link>
          </div>
        </div>

        <div className="relative h-56 w-full flex-1 md:h-72">
          <Image
            src="/images/hero-strawberries.jpg"
            alt="Hand holding freshly picked strawberries at the farm"
            fill
            className="rounded-3xl object-cover shadow-lg"
            priority
          />
        </div>
      </div>
    </section>
  );
}
