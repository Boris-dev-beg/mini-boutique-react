import type { LucideIcon } from "lucide-react";

export default function PageHeader({
  headerInfo,
}: {
  headerInfo: {
    icon: LucideIcon;
    title: string;
    desc: string;
  };
}) {
  const Icon = headerInfo.icon;
  return (
    <div className="text-white flex gap-4 items-center justify-center p-4">
      <span
        className={`bg-white/20 p-5 rounded-full`}
      >
        <Icon className="size-8" />
      </span>
      <div>
        <h1 className="page-title">{headerInfo.title}</h1>
        <p className="text-sm text-white">{headerInfo.desc}</p>
      </div>
    </div>
  );
}
