"use client";

import { useEffect, useState } from "react";

export interface TocItem {
  id: string;
  heading: string;
}

interface TocAsideProps {
  items: TocItem[];
  label: string;
}

export function TocAside({ items, label }: TocAsideProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-80px 0px -65% 0px",
        threshold: [0, 1],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <aside
      aria-label={label}
      className="no-print hidden xl:sticky xl:top-20 xl:block xl:w-56 xl:shrink-0 xl:self-start"
    >
      <p className="text-xs font-bold tracking-wider text-foreground uppercase">
        {label}
      </p>
      <nav aria-label={label} className="mt-3">
        <ul className="space-y-1 border-l border-border">
          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`-ml-px block border-l-2 py-1.5 pl-3 text-xs leading-snug transition-colors ${
                    isActive
                      ? "border-primary font-semibold text-primary"
                      : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
                  }`}
                >
                  {item.heading}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
