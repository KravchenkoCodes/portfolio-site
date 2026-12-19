import Link from "next/link";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="wrap section-rule flex flex-col justify-between gap-3 py-8 text-xs text-subtle sm:flex-row">
      <p>
        {site.footer.copyright} · {site.name} · <Link href="/privacy" className="hover:text-paper">Privacy</Link>
      </p>
      <p>{site.footer.models}</p>
    </footer>
  );
}
