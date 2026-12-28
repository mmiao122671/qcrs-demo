import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export type FAQItem = {
  question: string;
  answer: string;
  confirm?: string;
};

export default function FAQAccordion({ items, allowMultiple = false }: { items: FAQItem[]; allowMultiple?: boolean }) {
  const [openIndices, setOpenIndices] = useState<number[]>([]);

  const toggle = (i: number) => {
    setOpenIndices((prev) => {
      if (prev.includes(i)) return prev.filter((x) => x !== i);
      return allowMultiple ? [...prev, i] : [i];
    });
  };

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = openIndices.includes(i);
        const panelId = `faq-panel-${i}`;
        const buttonId = `faq-button-${i}`;
        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border transition-colors ${
              isOpen ? 'border-brand-primary/20 bg-white shadow-card' : 'border-brand-primary/10 bg-white/80'
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-brand-primary sm:px-6"
              >
                <span>{item.question}</span>
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                    isOpen ? 'bg-brand-yellow text-brand-ink' : 'bg-brand-light-blue text-brand-primary'
                  }`}
                >
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </span>
              </button>
            </h3>
            {isOpen && (
              <div id={panelId} role="region" aria-labelledby={buttonId} className="animate-fadeIn px-5 pb-5 pt-1 text-sm leading-relaxed text-brand-ink/80 sm:px-6">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
