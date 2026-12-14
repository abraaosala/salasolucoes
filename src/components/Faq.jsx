import { useState } from 'react'
export default function Faq() {
  const [open, setOpen] = useState(-1)
  const items = [
    {
      q: 'Qual a diferença entre os 4 planos?',
      a: 'Starter: Landing Page one-page básica. Essencial: Site one-page completo com SEO. Ecossistema Pro: Site multipáginas (até 10), blog, design personalizado, integrações avançadas, hospedagem premium. Enterprise: E-commerce nativo, área de cliente, ERP/CRM, infraestrutura dedicada com SLA 99.95%.',
    },
    {
      q: 'Posso começar num plano menor e subir depois?',
      a: 'Sim. Pode começar no Starter ou Essencial e migrar para Pro ou Enterprise quando o negócio crescer. Migração gratuita e sem perda de dados ou SEO.',
    },
    {
      q: 'Quanto tempo demora a entrega?',
      a: 'Starter: 5 dias. Essencial: 7 dias. Pro: 14 dias. Enterprise: 30-45 dias (projeto custom). Primeira prévia em 48h para todos os planos.',
    },
    {
      q: 'O que está incluído no preço mensal?',
      a: 'Domínio (.co.ao/.com) por 1 ano, hospedagem NVMe + CDN Cloudflare, SSL, backups diários, atualizações de segurança, suporte por email/WhatsApp. Pro e Enterprise incluem gestor de projecto dedicado.',
    },
    {
      q: 'Preciso de conhecimentos técnicos para gerir o site?',
      a: 'Não. Entregamos com CMS intuitivo (WordPress ou headless) e damos formação de 1h incluída. No Pro/Enterprise, a equipa trata de tudo: conteúdo, atualizações, backups.',
    },
    {
      q: 'Como funciona o formulário de orçamento?',
      a: 'Preenche o formulário na secção "Pedir Orçamento", escolhe o plano pretendido e envia. Recebe resposta em até 2h úteis com proposta detalhada, timeline e próximos passos. Sem compromisso.',
    },
    {
      q: 'Fazem integração com WhatsApp, ERP, CRM?',
      a: 'Sim. Todos os planos têm botão WhatsApp flutuante. Pro: WhatsApp Business API, GA4, Pixel, GTM. Enterprise: ERP (Primavera, Sage, Odoo), CRM, automações via Zapier/Make/webhooks.',
    },
    {
      q: 'E se não gostar do design? Quantas revisões?',
      a: 'Starter/Essencial: 2 revisões de design. Pro: revisões ilimitadas até aprovação. Enterprise: design system co-criado com a sua equipa. Primeira prévia em 48h para validar direção.',
    },
    {
      q: 'Há fidelização ou posso cancelar a qualquer momento?',
      a: 'Sem fidelização. Cancelamento flexível a qualquer momento, sem multas. O domínio fica seu. Desconto de 15% no pagamento anual (Enterprise).',
    },
    {
      q: 'Que suporte técnico está incluído?',
      a: 'Starter/Essencial: email + WhatsApp (horário comercial). Pro: gestor dedicado, SLA 4h, ajustes mensais, formação equipa. Enterprise: equipa dedicada 24/7, SLA 1h, monitoramento proativo.',
    },
  ]
  return (
    <section id="faq" className="max-w-[800px] mx-auto px-5 mt-8">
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