import { useState } from 'react'
import { AlertTriangle, Zap, X } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'
import { formatDateFull } from '../../utils/dates'

const STORAGE_KEY = 'dismissed-conflicts'

function getDismissed(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return new Set(raw ? JSON.parse(raw) : [])
  } catch {
    return new Set()
  }
}

function saveDismissed(set: Set<string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]))
}

export function ConflictAlert() {
  const { conflicts } = useAppContext()
  const [dismissed, setDismissed] = useState<Set<string>>(getDismissed)

  const visible = conflicts.filter(c => !dismissed.has(c.fecha))
  if (!visible.length) return null

  function dismiss(fecha: string) {
    setDismissed(prev => {
      const next = new Set(prev)
      next.add(fecha)
      saveDismissed(next)
      return next
    })
  }

  const triple = visible.find(c => c.items.length >= 3)
  const others = visible.filter(c => c !== triple)

  return (
    <div className="space-y-3 mb-5">
      {triple && (
        <div className="conflict-pulse rounded-xl border-2 border-amber-400 bg-amber-400/5 p-4 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 bg-amber-400" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <Zap size={18} className="text-amber-400 shrink-0" fill="currentColor" />
              <span className="font-display font-bold text-amber-400 text-sm uppercase tracking-widest">
                Conflicto crítico
              </span>
              <span className="font-mono text-xs text-amber-400/70 ml-auto mr-2">
                {formatDateFull(triple.fecha)}
              </span>
              <button
                onClick={() => dismiss(triple.fecha)}
                className="text-amber-400/50 hover:text-amber-400 transition-colors shrink-0"
                title="Entendido"
              >
                <X size={16} />
              </button>
            </div>
            <p className="font-display text-white font-semibold text-base mb-2">
              {triple.items.length} exámenes el mismo día — necesitás resolver esto con la facultad
            </p>
            <ul className="space-y-1.5">
              {triple.items.map(({ materia, evaluacion }) => (
                <li key={evaluacion.id} className="flex items-center gap-2 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                  <span className="text-white font-display">{materia.nombre}</span>
                  <span className="text-amber-400/60 font-mono text-xs ml-auto">{evaluacion.nombre}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => dismiss(triple.fecha)}
              className="mt-3 text-xs font-display text-amber-400/60 hover:text-amber-400 transition-colors underline underline-offset-2"
            >
              Entendido, ocultar
            </button>
          </div>
        </div>
      )}

      {others.map(conflict => (
        <div
          key={conflict.fecha}
          className="rounded-xl border border-amber-400/30 bg-amber-400/5 px-4 py-3 flex items-start gap-3"
        >
          <AlertTriangle size={15} className="text-amber-400 mt-0.5 shrink-0" />
          <div className="min-w-0 flex-1">
            <span className="font-mono text-xs text-amber-400">{formatDateFull(conflict.fecha)}</span>
            <p className="text-sm text-slate-200 mt-0.5">
              {conflict.items.map(i => i.materia.nombre).join(' · ')}
            </p>
          </div>
          <button
            onClick={() => dismiss(conflict.fecha)}
            className="text-amber-400/40 hover:text-amber-400 transition-colors shrink-0 mt-0.5"
            title="Entendido"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}
