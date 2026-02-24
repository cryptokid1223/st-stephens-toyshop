import Link from "next/link";

type Props = {
  href: string;
  title: string;
  subtitle: string;
  icon: string;
  gradient: string;
};

export function CategoryCard({ href, title, subtitle, icon, gradient }: Props) {
  return (
    <Link
      href={href}
      className={`group flex min-h-[230px] flex-1 cursor-pointer flex-col justify-between rounded-3xl ${gradient} p-6 text-left text-white shadow-xl transition hover:scale-105 hover:shadow-2xl`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold drop-shadow-sm">
            {title}
          </h2>
          <p className="mt-1 max-w-xs text-sm opacity-90">{subtitle}</p>
        </div>
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-4xl shadow-inner">
          {icon}
        </div>
      </div>
      <p className="mt-6 text-sm font-semibold tracking-wide">
        Tap to peek inside{" "}
        <span className="inline-block translate-x-0 transition group-hover:translate-x-1">
          🎁
        </span>
      </p>
    </Link>
  );
}

