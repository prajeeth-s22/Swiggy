import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Play, RotateCcw, Sparkles, X } from 'lucide-react'
import { DEMO_STEPS } from '@/data/roadmapAndBusiness'
import { useApp } from '@/context/AppContext'
import { Button } from '@/components/ui/primitives'

export function DemoModeBar() {
  const { demoModeOpen, setDemoModeOpen, demoStep, setDemoStep, resetAllDemoData } = useApp()
  const navigate = useNavigate()

  const current = DEMO_STEPS.find((s) => s.step === demoStep) ?? DEMO_STEPS[0]

  const goToStep = (stepNum: number) => {
    const clamped = Math.max(1, Math.min(DEMO_STEPS.length, stepNum))
    setDemoStep(clamped)
    const target = DEMO_STEPS.find((s) => s.step === clamped)
    if (target) navigate(target.route)
  }

  return (
    <AnimatePresence>
      {demoModeOpen && (
        <motion.aside
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="no-print fixed bottom-4 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 rounded-2xl border border-[#18202B]/15 bg-[#18202B] text-white shadow-2xl shadow-[#18202B]/30"
          aria-label="Judge Demonstration Walkthrough"
        >
          <div className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FC8019] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  <Sparkles size={11} />
                  Judge Demo · Step {current.step} of {DEMO_STEPS.length}
                </span>
                <span className="text-[11px] font-medium text-white/60">
                  ~{current.durationHint} · 3-min walkthrough
                </span>
              </div>
              <div className="font-display text-sm md:text-base font-bold text-white truncate">
                {current.title}
              </div>
              <p className="text-xs text-white/75 mt-0.5 line-clamp-2">
                {current.description}
              </p>
              <p className="hidden md:block text-[11px] text-[#FC8019]/90 mt-1 italic">
                Talk track: &ldquo;{current.talkTrack}&rdquo;
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                onClick={resetAllDemoData}
                title="Reset all demo data to initial state"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white/85 hover:bg-white/15 transition cursor-pointer"
              >
                <RotateCcw size={13} />
                Reset
              </button>
              <button
                onClick={() => goToStep(current.step - 1)}
                disabled={current.step <= 1}
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/10 p-2 text-white hover:bg-white/20 disabled:opacity-35 transition cursor-pointer"
                aria-label="Previous demo step"
              >
                <ArrowLeft size={15} />
              </button>
              <Button
                size="sm"
                variant="primary"
                onClick={() => {
                  if (current.step < DEMO_STEPS.length) {
                    goToStep(current.step + 1)
                  } else {
                    navigate('/presentation')
                  }
                }}
              >
                <Play size={12} />
                {current.step < DEMO_STEPS.length ? 'Next Step' : 'Open 5-Slide Deck'}
                <ArrowRight size={13} />
              </Button>
              <button
                onClick={() => setDemoModeOpen(false)}
                className="inline-flex items-center justify-center rounded-xl p-2 text-white/60 hover:text-white hover:bg-white/10 transition cursor-pointer"
                aria-label="Close demo bar"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Step progress rail */}
          <div className="flex gap-1 px-4 pb-3">
            {DEMO_STEPS.map((s) => (
              <button
                key={s.step}
                onClick={() => goToStep(s.step)}
                title={`Step ${s.step}: ${s.title}`}
                className={`h-1.5 flex-1 rounded-full transition-all cursor-pointer ${
                  s.step < current.step
                    ? 'bg-[#168C83]'
                    : s.step === current.step
                    ? 'bg-[#FC8019]'
                    : 'bg-white/15 hover:bg-white/30'
                }`}
              />
            ))}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
