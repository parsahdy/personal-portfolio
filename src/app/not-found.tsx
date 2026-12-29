import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center pt-32">
      <div className="shell">
        <p className="label text-accent">404 / Not found</p>
        <h1 className="display-xl mt-6">
          Lost<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
          The page you were looking for does not exist. The work, however, is still one click away.
        </p>
        <Link href="/" className="btn btn-ghost mt-8 w-fit">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back home
        </Link>
      </div>
    </section>
  );
}
