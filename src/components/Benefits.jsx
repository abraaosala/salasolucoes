export default function Benefits() {
  const services = [
    {
      id: 'P1',
      icon: '⊕',
      title: 'Desenvolvimento de software',
      subtitle: 'Websites, apps e sistemas à medida',
      items: [
        'Websites e aplicações web (abrem no navegador)',
        'Aplicações para telemóvel',
        'Sistemas de informação à medida (clientes, vendas, stock)',
      ],
      description:
        'Programas e aplicações feitos à medida do seu negócio. Criamos de raiz aquilo de que precisa, em vez de o obrigar a usar um programa genérico que não se adapta ao seu trabalho.',
      example:
        'Uma clínica que quer marcar consultas pela internet, ou uma loja que quer receber encomendas pelo telemóvel: nós construímos o site ou a aplicação para isso.',
    },
    {
      id: 'P2',
      icon: '✆',
      title: 'Consultoria em Tecnologias de Informação',
      subtitle: 'Análise, arquitectura e plano digital',
      items: [
        'Análise das necessidades da empresa',
        'Arquitectura de sistemas (a "planta" de como tudo se liga)',
        'Plano de transformação digital',
      ],
      description:
        'Ajudamos a perceber que tecnologia o seu negócio realmente precisa e como organizá-la. A transformação digital é passar para o computador o que hoje se faz em papel ou à mão, para poupar tempo e evitar erros.',
      example:
        'Uma empresa que ainda regista vendas em cadernos: analisamos o seu dia-a-dia e mostramos o caminho para digitalizar, passo a passo.',
    },
    {
      id: 'P3',
      icon: '⚡',
      title: 'Engenharia e consultoria informática',
      subtitle: 'Estudo, melhoria e acompanhamento técnico',
      items: [
        'Estudo e melhoria de sistemas existentes',
        'Projecto de soluções informáticas',
        'Acompanhamento técnico para empresas',
      ],
      description:
        'É como ter um engenheiro para a parte informática: projectamos, melhoramos e resolvemos problemas nos sistemas que a empresa usa todos os dias, para que funcionem bem e de forma segura.',
      example:
        'Os computadores da empresa estão lentos ou os programas não comunicam entre si? Analisamos a causa e propomos a solução.',
    },
    {
      id: 'P4',
      icon: '♡',
      title: 'Formação, mentoria e ensino privado',
      subtitle: 'TI, programação e capacitação técnica',
      items: [
        'Tecnologias de informação e informática',
        'Programação e ciências da computação',
        'Mentoria e capacitação técnica',
      ],
      description:
        'Ensinamos tecnologia a pessoas e equipas: formação profissional, capacitação técnica e mentoria (acompanhamento próximo por alguém com experiência). É ensino privado e não confere grau académico, mas desenvolve competências práticas para o trabalho.',
      example:
        'Preparar a equipa para usar um novo sistema, ou ajudar um jovem a dar os primeiros passos em programação.',
    },
  ]

  return (
    <section id="beneficios" className="max-w-[1160px] mx-auto px-5 mt-6">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-white border border-[#d6e2ff] rounded-full pl-1 pr-3 py-1 shadow-sm text-xs font-semibold">
          <span className="bg-[#0b2d7a] text-white text-[10px] px-2.5 py-1 rounded-full font-extrabold tracking-widest">
            ÁREAS PRINCIPAIS
          </span>
        </div>
        <h2 className="mt-4 text-[28px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[0.98] tracking-[-0.02em] text-[#0b2d7a]">
          As nossas 4 áreas principais
        </h2>
        <p className="mt-3 text-[14px] text-[#4a5a7a] max-w-[600px] mx-auto">
          Soluções completas para o seu negócio crescer com tecnologia, mesmo sem dominar o assunto.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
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
