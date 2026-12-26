import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-[#E8EDE4] px-4 text-center text-[#1F2A37] dark:bg-[#16202B] dark:text-[#E8EDF2]">
      <h1 className="font-display text-4xl font-bold">404</h1>
      <p className="mt-2 text-base text-[#1F2A37]/80 dark:text-[#E8EDF2]/80">
        Page not found.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-[#C2255C] px-5 py-2.5 font-display text-sm font-bold text-white transition-opacity hover:opacity-90 dark:bg-[#E0447C]"
      >
        Back to map
      </Link>
    </div>
  );
}
