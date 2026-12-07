'use client'

import { useId, useState } from 'react'
import { Plus } from './icons'

type Item = { q: string; a: string }

export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const uid = useId()

  return (
    <div className="divide-y divide-ink/12 border-t border-ink/12">
      {items.map((item, index) => {
        const isOpen = open === index
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                id={`${uid}-trigger-${index}`}
                aria-expanded={isOpen}
                aria-controls={`${uid}-panel-${index}`}
                onClick={() => setOpen(isOpen ? null : index)}
                className="group flex w-full items-start justify-between gap-8 py-6 text-left transition-colors duration-300 hover:text-red"
              >
                <span className="flex gap-5">
                  <span className="pt-1.5 text-[0.6rem] font-medium tracking-[0.14em] text-red/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="max-w-2xl text-[1.05rem] font-medium leading-snug tracking-[-0.01em] md:text-[1.15rem]">
                    {item.q}
                  </span>
                </span>
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 ${
                    isOpen ? 'rotate-45 border-red bg-red text-paper' : 'group-hover:border-ink/50'
                  }`}
                >
                  <Plus className="h-3.5 w-3.5" />
                </span>
              </button>
            </h3>
            <div
              id={`${uid}-panel-${index}`}
              role="region"
              aria-labelledby={`${uid}-trigger-${index}`}
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-7 pl-10 pr-12 text-[0.95rem] leading-relaxed text-ink/65">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
