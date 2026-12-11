import { useState } from 'react'
export default function Faq() {
  const [open, setOpen] = useState(-1)
  const items = [
    {
      q: 'Preciso de saber tecnologia para contratar?',
      a: 'Não. Explicamos tudo em linguagem simples, sem termos complicados. Nós tratamos da parte técnica por si.',
    },
    {
      q: 'Posso começar com um projecto pequeno?',
      a: 'Sim. Pode começar com um site simples (Plano Essencial One-Page) e crescer depois para o Ecossistema Pro quando precisar.',
    },
    {
      q: 'Quanto tempo para ficar online?',
      a: 'One-Page em até 7 dias e Pro em até 14 dias após briefing e conteúdos. Primeira prévia em 48h.',
    },
    {
      q: 'O domínio e hospedagem estão inclusos?',
      a: 'Sim — 1 ano de domínio (.co.ao/.com) + hospedagem de alta velocidade + SSL já inclusos em ambos os planos.',
    },
    {
      q: 'Consigo editar o site depois?',
      a: 'Sim. Entregamos com CMS simples e damos formação rápida. Suporte contínuo incluído no plano Pro.',
    },
    {
      q: 'Fazem integração com WhatsApp e redes sociais?',
      a: 'Sim — botão flutuante, links rastreáveis e integração com Instagram/Facebook/LinkedIn.',
    },
    {
      q: 'O que inclui o suporte técnico?',
      a: 'No plano Pro: acompanhamento após lançamento, ajustes, atualizações de segurança, backups e formação da equipa.',
    },
    {
      q: 'Como peço um orçamento?',
      a: 'Ligue ou envie mensagem para 936 356 778, ou escreva para geral@salasolucoes.com. Resposta em até 2 horas úteis.',
    },
  ]
  return (
    <section id="faq" className="max-w-[700px] mx-auto px-5 mt-8">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-white border border-[#d6e2ff] rounded-full pl-1 pr-3 py-1 shadow-sm text-xs font-semibold mx-auto">
          <span className="bg-[#0b2d7a] text-white text-[10px] px-2.5 py-1 rounded-full font-extrabold tracking-widest">
            PERGUNTAS FREQUENTES
          </span>
        </div>
        <h2 className="mt-4 text-[28px] sm:text-[34px] font-extrabold leading-[0.98] tracking-[-0.02em] text-[#0b2d7a]">
          Perguntas frequentes
        </h2>
        <p className="mt-2 text-[14px] text-[#4a5a7a]">
          Tire as suas dúvidas. Se não encontrar a resposta, fale connosco directamente.
        </p>
      </div>
      <div className="grid gap-2">
        {items.map((f, i) => (
          <div
            key={f.q}
            className={`border rounded-xl overflow-hidden ${open === i ? 'border-[#044ac8] bg-[#f7f9ff]' : 'border-[#e6ecfa] bg-white'}`}
          >
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3"
            >
              <span className="text-sm font-semibold text-[#0b2d7a]">{f.q}</span>
              <span
                className={`w-7 h-7 rounded-full grid place-items-center text-sm shrink-0 border ${open === i ? 'bg-[#044ac8] text-white border-[#044ac8]' : 'bg-white text-[#044ac8] border-[#d6e2ff]'}`}
              >
                {open === i ? '−' : '+'}
              </span>
            </button>
            {open === i && (
              <div className="px-4 pb-3.5 text-sm text-[#4a5a7a] leading-relaxed">{f.a}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
