import { useState, useEffect } from 'react'

export default function WhatsAppFloat() {
  const [expanded, setExpanded] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 3000)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <>
      <button
        onClick={() => setExpanded(!expanded)}
        className={`fixed bottom-5 right-5 z-50 transition-all duration-300 ${
          expanded ? 'right-5' : 'right-5'
        }`}
        aria-label="Abrir opções de contacto"
      >
        <a
          href="https://wa.me/244936356778"
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-[#25D366] hover:bg-[#1ebe5a] text-white rounded-full shadow-[0_12px_28px_rgba(37,211,102,0.45)] grid place-items-center text-2xl transition transform hover:scale-105 animate-bounce-gentle"
          aria-label="WhatsApp"
        >
          ✆
        </a>
      </button>

      {expanded && (
        <div className="fixed bottom-5 right-5 z-40 animate-slide-in-right">
          <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(6,30,90,0.2)] border border-[#e6ecfa] p-4 min-w-[220px] flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#0b2d7a] tracking-wide">
                CONTACTO RÁPIDO
              </span>
              <button
                onClick={() => setExpanded(false)}
                className="w-6 h-6 rounded-full bg-[#f3f7ff] text-[#0b2d7a] grid place-items-center hover:bg-[#e6ecfa] transition text-sm"
              >
                ✕
              </button>
            </div>
            <a
              href="https://wa.me/244936356778"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 bg-[#25D366] hover:bg-[#1ebe5a] text-white rounded-xl px-4 py-3 transition shadow-[0_4px_16px_rgba(37,211,102,0.3)]"
            >
              <span className="w-8 h-8 rounded-full bg-white/20 grid place-items-center text-lg">
                ✆
              </span>
              <div className="leading-tight">
                <div className="font-bold text-sm">WhatsApp</div>
                <div className="text-[11px] opacity-90">936 356 778</div>
              </div>
            </a>
            <a
              href="tel:+244936356778"
              className="flex items-center gap-3 bg-[#044ac8] hover:bg-[#0339a8] text-white rounded-xl px-4 py-3 transition shadow-[0_4px_16px_rgba(4,74,200,0.3)]"
            >
              <span className="w-8 h-8 rounded-full bg-white/20 grid place-items-center text-lg">
                📞
              </span>
              <div className="leading-tight">
                <div className="font-bold text-sm">Ligar</div>
                <div className="text-[11px] opacity-90">936 356 778</div>
              </div>
            </a>
            <a
              href="mailto:geral@salasolucoes.com"
              className="flex items-center gap-3 bg-[#0b2d7a] hover:bg-[#0a245f] text-white rounded-xl px-4 py-3 transition shadow-[0_4px_16px_rgba(6,30,90,0.3)]"
            >
              <span className="w-8 h-8 rounded-full bg-white/20 grid place-items-center text-lg">
                ✉
              </span>
              <div className="leading-tight">
                <div className="font-bold text-sm">E-mail</div>
                <div className="text-[11px] opacity-90">geral@salasolucoes.com</div>
              </div>
            </a>
            <div className="pt-2 border-t border-[#e6ecfa] text-center text-[11px] text-[#6b7a9a]">
              Resposta em até 2 horas úteis
            </div>
          </div>
        </div>
      )}
    </>
  )
}
