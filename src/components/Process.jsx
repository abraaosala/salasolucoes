export default function Process() {
  const steps = [
    {
      n: '01',
      icon: '💬',
      title: 'Conversamos',
      description:
        'Percebemos o que o seu negócio precisa. Falamos a sua língua, sem jargão técnico.',
    },
    {
      n: '02',
      icon: '📋',
      title: 'Propomos',
      description:
        'Apresentamos a solução ideal e o orçamento claro, sem surpresas nem custos escondidos.',
    },
    {
      n: '03',
      icon: '🚀',
      title: 'Executamos',
      description:
        'Desenvolvemos, instalamos ou configuramos tudo o que combinámos, com qualidade e prazo.',
    },
    {
      n: '04',
      icon: '🤝',
      title: 'Apoiamos',
      description:
        'Acompanhamos depois de entregue: suporte, ajustes e formação para a sua equipa.',
    },
  ]

  return (
    <section id="processo" className="max-w-[1160px] mx-auto px-5 mt-6">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-white border border-[#d6e2ff] rounded-full pl-1 pr-3 py-1 shadow-sm text-xs font-semibold">
          <span className="bg-[#0b2d7a] text-white text-[10px] px-2.5 py-1 rounded-full font-extrabold tracking-widest">
            COMO FUNCIONA
          </span>
        </div>
        <h2 className="mt-4 text-[28px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[0.98] tracking-[-0.02em] text-[#0b2d7a]">
          Como funciona, em 4 passos
        </h2>
        <p className="mt-3 text-[14px] text-[#4a5a7a] max-w-[600px] mx-auto">
          Simples, transparente e focado no resultado do seu negócio.
        </p>
      </div>
      <div className="relative">
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d6e2ff] to-transparent -translate-y-1/2 z-0" />
        <div className="relative flex flex-col lg:flex-row gap-6 z-10">
          {steps.map((s) => (
            <div key={s.n} className="relative flex-1 flex flex-col items-center text-center">
              <div className="relative flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#044ac8] to-[#0b2d7a] text-white flex items-center justify-center text-[22px] font-extrabold shadow-[0_12px_30px_rgba(4,74,200,0.3)] z-10 mb-4">
                  {s.n}
                </div>
                <div className="w-14 h-14 rounded-full bg-white border-4 border-[#044ac8] flex items-center justify-center text-2xl mb-4 shadow-[0_8px_24px_rgba(6,30,90,0.15)]">
                  {s.icon}
                </div>
                <h3 className="text-[16px] font-extrabold text-[#0b2d7a] mb-2">{s.title}</h3>
                <p className="text-[12px] text-[#5a6a8a] leading-relaxed max-w-[200px]">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
