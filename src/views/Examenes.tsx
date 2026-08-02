import { useMemo } from 'react'
import { useAppContext } from '../context/AppContext'
import { daysUntil, formatDateFull, isToday, isPast, todayStr } from '../utils/dates'
import { COLORS } from '../utils/colors'

const TIPO_LABEL: Record<string, string> = {
  parcial_1: 'Parcial 1',
  parcial_2: 'Parcial 2',
  recuperatorio: 'Recuperatorio',
  final: 'Final',
  final_adelantado: 'Final Adelantado',
  trabajo_final: 'Trabajo Final',
}

function DaysChip({ fecha }: { fecha: string }) {
  const hoy = isToday(fecha)
  const days = daysUntil(fecha)

  if (hoy) return (
    <span className="font-display font-bold text-sm text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-full">
      ¡HOY!
    </span>
  )
  if (days <= 7) return (
    <span className="font-mono font-bold text-sm text-red-400 bg-red-400/10 px-2.5 py-1 rounded-full">
      {days}d
    </span>
  )
  if (days <= 14) return (
    <span className="font-mono font-bold text-sm text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-full">
      {days}d
    </span>
  )
  return (
    <span className="font-mono text-sm text-slate-400 bg-white/5 px-2.5 py-1 rounded-full">
      {days}d
    </span>
  )
}

export function Examenes() {
  const { activeEvaluaciones, activeMaterias } = useAppContext()
  const today = todayStr()

  const { upcoming, past } = useMemo(() => {
    const withFecha = activeEvaluaciones
      .filter(e => e.fecha && e.estado !== 'aprobado' && e.estado !== 'promocionado')
      .map(e => ({
        ev: e,
        mat: activeMaterias.find(m => m.id === e.materiaId),
      }))
      .filter(x => x.mat)

    return {
      upcoming: withFecha
        .filter(x => x.ev.fecha! >= today)
        .sort((a, b) => a.ev.fecha!.localeCompare(b.ev.fecha!)),
      past: withFecha
        .filter(x => x.ev.fecha! < today)
        .sort((a, b) => b.ev.fecha!.localeCompare(a.ev.fecha!)),
    }
  }, [activeEvaluaciones, activeMaterias, today])

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="font-display font-bold text-white text-xl tracking-tight">Exámenes</h1>
        <p className="font-mono text-xs text-slate-500 mt-0.5">
          {upcoming.length} próximos · {past.length} pasados
        </p>
      </div>

      {/* Upcoming */}
      {upcoming.length === 0 ? (
        <div className="rounded-xl border border-dashed border-navy-600 p-10 text-center">
          <p className="font-display text-slate-400">No hay exámenes programados próximamente</p>
        </div>
      ) : (
        <div className="space-y-2">
          {upcoming.map(({ ev, mat }) => {
            const c = COLORS[mat!.color]
            const hoy = isToday(ev.fecha!)
            return (
              <div
                key={ev.id}
                className={`rounded-xl border ${hoy ? 'border-amber-400/40 bg-amber-400/5' : `${c.border} bg-white/[0.02]`} px-4 py-3 flex items-center gap-4`}
              >
                <div className={`w-1 self-stretch rounded-full ${c.dot} shrink-0`} />
                <div className="flex-1 min-w-0">
                  <p className={`font-display font-semibold text-sm ${c.text} truncate`}>
                    {mat!.nombre}
                  </p>
                  <p className="font-display text-xs text-slate-400 mt-0.5">
                    {TIPO_LABEL[ev.tipo] ?? ev.nombre}
                    {ev.hora && <span className="font-mono ml-2 text-slate-500">{ev.hora}</span>}
                    {ev.lugar && <span className="text-slate-500"> · {ev.lugar}</span>}
                  </p>
                  <p className="font-mono text-[11px] text-slate-500 mt-0.5">
                    {formatDateFull(ev.fecha!)}
                  </p>
                </div>
                <DaysChip fecha={ev.fecha!} />
              </div>
            )
          })}
        </div>
      )}

      {/* Past */}
      {past.length > 0 && (
        <>
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-white/6" />
            <span className="font-mono text-[10px] text-slate-600 uppercase tracking-widest">Pasados</span>
            <div className="h-px flex-1 bg-white/6" />
          </div>
          <div className="space-y-2">
            {past.map(({ ev, mat }) => {
              const c = COLORS[mat!.color]
              return (
                <div
                  key={ev.id}
                  className="rounded-xl border border-white/5 bg-white/[0.01] px-4 py-3 flex items-center gap-4 opacity-50"
                >
                  <div className={`w-1 self-stretch rounded-full ${c.dot} shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm text-slate-300 truncate">{mat!.nombre}</p>
                    <p className="font-display text-xs text-slate-500 mt-0.5">
                      {TIPO_LABEL[ev.tipo] ?? ev.nombre}
                    </p>
                    <p className="font-mono text-[11px] text-slate-600 mt-0.5">
                      {formatDateFull(ev.fecha!)}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-600">
                    hace {Math.abs(daysUntil(ev.fecha!))}d
                  </span>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
