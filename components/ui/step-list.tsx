interface Step {
  title: string
  text?: string
}

// Numbered sequence — only for real step-by-step processes.
function StepList({ steps }: { steps: readonly Step[] }) {
  return (
    <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-8 gap-y-10">
      {steps.map((step, index) => (
        <li key={step.title} className="flex flex-col gap-3 border-t border-line-strong pt-6" data-reveal>
          <span className="font-display text-4xl font-medium tabular-nums text-fg-muted" aria-hidden="true">
            {index + 1}
          </span>
          <h3 className="text-[22px] font-medium text-fg-strong">{step.title}</h3>
          {step.text && <p className="leading-[1.55]">{step.text}</p>}
        </li>
      ))}
    </ol>
  )
}

export { StepList }
