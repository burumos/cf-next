import Link from "next/link";
import HeaderAccordion from "./components/menu";

export default async function Template({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="max-w-[1500px] mx-auto px-3 flex flex-column justify-between">
        <div className="flex gap-4">
          <Link href="/" className="flex items-center">
            <span className="material-symbols-outlined text-4xl">home</span>
          </Link>
          <HeaderAccordion />
        </div>
      </div>
      {children}
    </div>
  );
}
