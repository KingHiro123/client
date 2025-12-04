// app/page.tsx
import Hero from "../components/Hero";
import HighlightSection from "../components/HighlightSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HighlightSection />

      <section className="mx-auto max-w-5xl px-4 py-10 grid gap-8 md:grid-cols-[2fr,1fr]">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-stone-900">
            Opening hours & seasons
          </h2>
          <p className="mt-2 text-sm text-stone-700">
            Strawberry-picking season typically runs from early June to late
            August. Outside of picking season, our farm shop and cafe remain
            open on selected days.
          </p>
          <ul className="mt-4 text-sm text-stone-800 space-y-1">
            <li>• Friday – Sunday: 9:00am to 6:00pm</li>
            <li>• Last entry to the fields: 5:30pm</li>
            <li>• Closed Monday – Thursday except public holidays</li>
          </ul>
        </div>

        <aside className="rounded-2xl bg-white p-4 shadow-sm border border-red-50 text-sm">
          <h3 className="font-semibold text-stone-900">
            Quick visit checklist
          </h3>
          <ul className="mt-3 space-y-1 text-stone-700">
            <li>✔ Comfortable shoes (fields can be muddy)</li>
            <li>✔ Sun protection (hat, sunscreen)</li>
            <li>✔ Reusable bags or cooler if you are buying extra</li>
            <li>✔ Cash or card for the farm shop</li>
          </ul>
        </aside>
      </section>
    </>
  );
}

// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           // className="dark:invert"
//           src="/precure.jpg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }
