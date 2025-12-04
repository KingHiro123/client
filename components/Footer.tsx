// components/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-white mt-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-sm text-stone-600 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Sunny Acres Strawberry Farm.</p>
        <div className="flex flex-wrap gap-4">
          <span>123 Berry Lane, Strawberry Valley</span>
          <span>Open: Fri–Sun, 9am–6pm</span>
          <Link href="/contact" className="text-red-600 hover:underline">
            Get in touch
          </Link>
        </div>
      </div>
    </footer>
  );
}
