export default function ComplementaryServices() {
  const services = [
    {
      id: 'C1',
      icon: '▭',
      title: 'Infraestruturas de TI, hosting e e-mail',
      subtitle: 'A base invisível que mantém tudo a funcionar.',
      items: [
        'Gestão de infraestruturas de TI',
        'Administração de servidores (locais e cloud)',
        'Alojamento de websites (hosting)',
        'Correio electrónico corporativo',
      ],
      description:
        'Servidores são computadores potentes que guardam e entregam sites e dados; podem estar na empresa ou na "cloud" (nuvem), isto é, na internet. Hosting é o "espaço alugado" onde o site fica guardado para estar sempre online. O e-mail corporativo usa o nome da sua empresa.',
      example:
        'O site da sua empresa está sempre disponível e a equipa tem e-mails como nome@suaempresa.co.ao, em vez de endereços genéricos.',
    },
    {
      id: 'C2',
      icon: '▭',
      title: 'Sistemas de gestão, redes e suporte técnico',
      subtitle: 'Tudo instalado, ligado e a funcionar na sua loja ou escritório.',
      items: [
        'Sistemas de facturação e gestão comercial',
        'POS (ponto de venda)',
        'Redes de computadores',
        'Suporte técnico especializado',
      ],
      description:
        'Instalamos os sistemas do dia-a-dia: facturação (emitir facturas), gestão comercial (vendas, stock e clientes) e POS (a caixa registadora digital). Montamos também a rede, que liga computadores, impressoras e internet, e damos suporte quando algo falha.',
      example:
        'Vai abrir uma loja: instalamos a caixa, o programa de facturação e a rede, e ensinamos a equipa a usar tudo.',
    },
    {
      id: 'C3',
      icon: '▭',
      title: 'Equipamentos, licenças e material electrónico',
      subtitle: 'Os equipamentos e programas certos, num só lugar.',
      items: [
        'Comercialização e distribuição',
        'Importação e exportação',
        'Equipamentos informáticos',
        'Licenças de software',
      ],
      description:
        'Fornecemos computadores, equipamentos informáticos e material electrónico. Fornecemos também licenças de software, que são a autorização legal para usar um programa, com actualizações e sem riscos.',
      example:
        'Está a montar um escritório novo: tratamos dos computadores e dos programas de que a equipa precisa para começar a trabalhar.',
    },
    {
      id: 'C4',
      icon: '▭',
      title: 'Apoio empresarial e gestão técnica',
      subtitle: 'Organização e acompanhamento da parte tecnológica do negócio.',
      items: [
        'Consultoria de gestão técnica',
        'Apoio empresarial',
        'Acompanhamento de projectos de TIC',
      ],
      description:
        'Ajudamos a planear, organizar e acompanhar tudo o que envolve as TIC (tecnologias de informação e comunicação) na sua empresa, para que as decisões sobre tecnologia sejam bem pensadas e tragam resultados.',
      example:
        'Quer investir em tecnologia mas não sabe por onde começar ou como acompanhar o projecto? Apoiamos o planeamento e a gestão técnica.',
    },
    {
      id: 'C5',
      icon: '▭',
      title: 'Gestão de empresas',
      subtitle: 'Gestão e participação em outros negócios.',
      items: [
        'Serviços de gestão de empresas',
        'Associação ou participação em sociedades (nos termos da lei)',
      ],
      description:
        'Além da tecnologia, prestamos serviços de gestão de empresas. A Sala Dev Soluções pode ainda dedicar-se a outras actividades e participar noutras sociedades, sempre nos termos permitidos por lei e com aprovação da assembleia geral.',
      example:
        'Uma empresa que precisa de apoio na gestão do dia-a-dia, ou um negócio com o qual possamos associar-nos de forma legal e transparente.',
    },
  ]

  return (
    <section id="servicos-complementares" className="max-w-[1160px] mx-auto px-5 mt-6">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-white border border-[#d6e2ff] rounded-full pl-1 pr-3 py-1 shadow-sm text-xs font-semibold mx-auto">
          <span className="bg-[#0b2d7a] text-white text-[10px] px-2.5 py-1 rounded-full font-extrabold tracking-widest">
            SERVIÇOS COMPLEMENTARES
          </span>
        </div>
        <h2 className="mt-4 text-[28px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[0.98] tracking-[-0.02em] text-[#0b2d7a]">
          Mais serviços para o seu negócio funcionar sem atritos
        </h2>
        <p className="mt-3 text-[14px] text-[#4a5a7a] max-w-[600px] mx-auto">
          Da infraestrutura ao equipamento, passando pela gestão técnica: tratamos de tudo para que
          se foque no seu core business.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((s) => (
          <div
            key={s.id}
            className="relative bg-white border border-[#e6ecfa] rounded-2xl p-5 hover:shadow-[0_16px_40px_rgba(6,30,90,0.12)] hover:border-[#044ac8]/30 transition-all duration-300"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-10 h-10 rounded-full bg-[#044ac8]/10 grid place-items-center text-[#044ac8] text-xl shrink-0">
                {s.icon}
              </span>
              <span className="text-[10px] font-extrabold text-[#044ac8] tracking-wide">
                {s.id}
              </span>
            </div>
            <h3 className="text-[15px] font-extrabold text-[#0b2d7a] leading-tight mb-1">
              {s.title}
            </h3>
            <p className="text-[11px] text-[#5a6a8a] mb-3">{s.subtitle}</p>
            <ul className="space-y-2 mb-3 text-[11px] text-[#4a5a7a]">
              {s.items.map((item, i) => (
                <li key={i} className="flex gap-2 items-start">
                  <span className="w-4 h-4 mt-0.5 shrink-0 text-[#044ac8] text-[10px]">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#e8eef7] text-[10px] text-[#6b7a9a] leading-relaxed">
              {s.description}
            </div>
            <div className="mt-3 pt-3 border-t border-[#e8eef7] text-[10px] text-[#8b9ab8] leading-relaxed italic">
              Exemplo: {s.example}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
