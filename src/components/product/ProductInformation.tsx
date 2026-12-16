import { useId, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { Product } from "@/lib/catalog";

const tabs = ["Specifications", "Features", "Applications"] as const;

export function ProductInformation({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [pressedRow, setPressedRow] = useState<number | null>(null);
  const id = useId();

  function rowInteraction(row: number, layout: string) {
    return {
      onPointerEnter: (event: PointerEvent<HTMLElement>) => {
        if (event.pointerType === "mouse" || event.pointerType === "pen") setHoveredRow(row);
      },
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        if (event.pointerType === "touch") setPressedRow(row);
      },
      onPointerUp: () => setPressedRow(null),
      onPointerCancel: () => setPressedRow(null),
      onPointerLeave: () => {
        setHoveredRow(null);
        setPressedRow(null);
      },
      className: `${layout} rounded-lg px-3 py-3 text-sm transition-colors ${
        hoveredRow === row || pressedRow === row ? "bg-accent" : "bg-white"
      }`,
    };
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (active + 1) % tabs.length; break;
      case "ArrowLeft": next = (active + tabs.length - 1) % tabs.length; break;
      case "Home": next = 0; break;
      case "End": next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    event.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus();
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-4 md:p-6">
      <div role="tablist" aria-label="Product information" className="flex w-full flex-nowrap gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:w-fit md:overflow-visible">
        {tabs.map((tab, index) => (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={active === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={handleKeyDown}
            className={`shrink-0 rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:bg-accent active:bg-accent ${
              active === index ? "bg-accent text-primary" : "text-muted-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={active !== index}
          tabIndex={0}
          className="mt-4"
        >
          {index === 0 ? (
            <dl className="space-y-2">
              {product.specs.map(([label, value], row) => (
                <div key={label} {...rowInteraction(row, "flex flex-wrap justify-between gap-3")}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="font-medium text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <ul className="space-y-2">
              {(index === 1 ? product.features : product.applications).map((value, row) => (
                <li key={value} {...rowInteraction(row, "text-foreground")}>
                  {value}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
