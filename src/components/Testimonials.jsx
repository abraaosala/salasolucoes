export default function Testimonials() {
  const testimonials = [
    {
      quote:
        'Em 3 semanas tínhamos site novo, e-mails profissionais e o WhatsApp a gerar pedidos todos os dias. A Sala entende de conversão, não só de design.',
      author: 'Helena M.',
      role: 'Clínica Essence, Luanda',
      plan: 'Plano Ecossistema Pro',
      rating: 5,
    },
    {
      quote:
        'A equipa explicou tudo em linguagem simples, sem termos técnicos. Sentimo-nos acompanhados do início ao fim. O resultado superou as expectativas.',
      author: 'João S.',
      role: 'Auto Peças Angola',
      plan: 'Plano Essencial One-Page',
      rating: 5,
    },
    {
      quote:
        'Precisávamos de um sistema de facturação e POS integrados. Instalaram tudo, formaram a equipa e dão suporte contínuo. Problema resolvido.',
      author: 'Maria T.',
      role: 'Loja Moda & Estilo, Benguela',
      plan: 'Serviços Complementares C2',
      rating: 5,
    },
  ]

  return (
    <section className="max-w-[1160px] mx-auto px-5 mt-6">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-white border border-[#d6e2ff] rounded-full pl-1 pr-3 py-1 shadow-sm text-xs font-semibold mx-auto">
          <span className="bg-[#0b2d7a] text-white text-[10px] px-2.5 py-1 rounded-full font-extrabold tracking-widest">
            PROVA SOCIAL
          </span>
        </div>
        <h2 className="mt-4 text-[28px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[0.98] tracking-[-0.02em] text-[#0b2d7a]">
          Clientes que cresceram connosco
        </h2>
        <p className="mt-3 text-[14px] text-[#4a5a7a] max-w-[600px] mx-auto">
          Resultados reais de empresas que confiaram na Sala Dev Soluções.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="bg-white border border-[#e6ecfa] rounded-2xl p-5 md:p-6 flex flex-col hover:shadow-[0_16px_40px_rgba(6,30,90,0.12)] hover:border-[#044ac8]/30 transition-all duration-300"
          >
            <div className="flex gap-1 mb-3">
              {[...Array(t.rating)].map((_, idx) => (
                <span key={idx} className="text-[#f59e0b] text-lg">
                  ★
                </span>
              ))}
            </div>
            <div className="text-[14px] leading-relaxed text-[#0b2d7a] flex-1 mb-4">
              &ldquo;{t.quote}&rdquo;
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-[#e6ecfa]">
              <div className="w-10 h-10 rounded-full bg-[#eef4ff] border border-[#d6e2ff] grid place-items-center text-[#044ac8] text-lg shrink-0">
                {t.author.charAt(0)}
              </div>
              <div>
                <div className="text-sm font-bold text-[#0b2d7a]">{t.author}</div>
                <div className="text-[11px] text-[#5a6a8a]">{t.role}</div>
              </div>
            </div>
            <div className="mt-3 text-[10px] font-semibold text-[#044ac8]">{t.plan}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-3 gap-3 md:grid-cols-3">
        {[
          { k: '98%', l: 'entregas\nno prazo' },
          { k: '<48h', l: 'para primeira\nversão' },
          { k: '24/7', l: 'suporte\nvia WhatsApp' },
        ].map((s) => (
          <div
            key={s.k}
            className="bg-[#0b2d7a] text-white rounded-xl p-4 md:p-5 text-center min-w-[110px]"
          >
            <div className="text-xl md:text-2xl font-extrabold">{s.k}</div>
            <div className="text-[11px] md:text-sm text-[#b9c7e8] whitespace-pre-line leading-tight mt-1">
              {s.l}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
