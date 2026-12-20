import {
  AlertTriangleIcon,
  InfoIcon,
  LightbulbIcon,
} from "@/app/_components/icons";
import type { CalloutTone } from "@/lib/wiki-types";

interface CalloutBoxProps {
  tone: CalloutTone;
  title: string;
  body: string;
}

const toneStyles: Record<
  CalloutTone,
  { container: string; label: string; badge: string }
> = {
  tip: {
    container:
      "border-callout-tip-border bg-callout-tip-bg text-callout-tip-fg",
    label: "Tips",
    badge: "bg-emerald-600/15 text-callout-tip-fg",
  },
  info: {
    container:
      "border-callout-info-border bg-callout-info-bg text-callout-info-fg",
    label: "Info",
    badge: "bg-sky-600/15 text-callout-info-fg",
  },
  warning: {
    container:
      "border-callout-warn-border bg-callout-warn-bg text-callout-warn-fg",
    label: "Peringatan",
    badge: "bg-amber-600/15 text-callout-warn-fg",
  },
};

export function CalloutBox({ tone, title, body }: CalloutBoxProps) {
  const style = toneStyles[tone];

  return (
    <aside
      role="note"
      aria-label={`${style.label}: ${title}`}
      className={`callout-block my-6 rounded-xl border border-l-4 p-4 ${style.container}`}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 shrink-0">
          {tone === "tip" && <LightbulbIcon className="h-5 w-5" />}
          {tone === "info" && <InfoIcon className="h-5 w-5" />}
          {tone === "warning" && <AlertTriangleIcon className="h-5 w-5" />}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded px-1.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${style.badge}`}
            >
              {style.label}
            </span>
            <p className="text-sm font-semibold">{title}</p>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed opacity-95">{body}</p>
        </div>
      </div>
    </aside>
  );
}
