import { useId, useState, type KeyboardEvent } from "react";
import type { Product } from "@/lib/catalog";

const tabs = ["Specifications", "Features", "Applications"] as const;

export function ProductInformation({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const id = useId();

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
      <div role="tablist" aria-label="Product information" className="flex flex-wrap gap-2">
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
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              active === index ? "bg-accent text-primary" : "text-muted-foreground hover:bg-surface"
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
                <div key={label} className={`flex flex-wrap justify-between gap-3 rounded-lg px-3 py-3 text-sm ${row % 2 === 0 ? "bg-surface" : "bg-white"}`}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="font-medium text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <ul className="space-y-2">
              {(index === 1 ? product.features : product.applications).map((value, row) => (
                <li key={value} className={`rounded-lg px-3 py-3 text-sm text-foreground ${row % 2 === 0 ? "bg-surface" : "bg-white"}`}>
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
