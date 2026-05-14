import Link from "next/link";
import { footerData } from "@/data/footer.data";

export default function Footer() {
  return (
    <footer className="relative border-t border-border/50 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <p className="font-display italic text-3xl text-foreground">
              {footerData.brand}
            </p>
            <p className="mt-2 text-[10px] tracking-[0.35em] text-primary/80">
              {footerData.tagline}
            </p>
            <p className="mt-6 text-sm text-foreground/65 max-w-sm leading-relaxed">
              {footerData.description}
            </p>
          </div>

          {footerData.columns.map((col) => (
            <div key={col.title} className="md:col-span-3">
              <p className="text-[10px] tracking-[0.3em] text-primary/80 mb-5">
                {col.title.toUpperCase()}
              </p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-foreground/75 hover:text-primary transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-12 border-t border-border/40 pt-8 flex flex-col md:flex-row md:justify-between gap-4">
            <p className="text-xs text-foreground/55">{footerData.address}</p>
            <p className="text-xs text-foreground/55 font-display italic">
              {footerData.hours}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/30 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="text-xs text-foreground/50 tracking-wide">
            © {new Date().getFullYear()} {footerData.brand}. Tüm hakları saklıdır.
          </p>
          <p className="text-xs text-foreground/40">
            Powered by{" "}
            <a
              href="https://tapy.to"
              target="_blank"
              rel="noopener"
              className="hover:text-primary transition-colors"
            >
              tapy.to
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
