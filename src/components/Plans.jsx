function Badge({ children, dark }) {
  return (
    <span
      className={`inline-flex items-center text-[10px] font-extrabold tracking-[0.1em] px-3 py-1.5 rounded-full ${dark ? 'bg-[#2ea0ff] text-white' : 'bg-[#044ac8] text-white'}`}
    >
      {children}
    </span>
  )
}

function PlanFeature({ icon, title, description, items }) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-[#e8eef7]">
      <div className="flex items-start gap-3 mb-3">
        <span className="w-8 h-8 rounded-lg bg-[#f3f7ff] grid place-items-center text-[#044ac8] shrink-0">
          {icon}
        </span>
        <div>
          <div className="text-[12px] font-bold text-[#0b2d7a]">{title}</div>
          {description && <div className="text-[10px] text-[#5a6a8a] mt-0.5">{description}</div>}
        </div>
      </div>
      <ul className="space-y-2 text-[11px] text-[#4a5a7a]">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 items-start">
            <span className="w-4 h-4 mt-0.5 shrink-0 text-[#044ac8] text-[10px]">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Plans() {
  return (
    <section id="planos" className="max-w-[1160px] mx-auto px-5 mt-6">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-white border border-[#d6e2ff] rounded-full pl-1 pr-3 py-1 shadow-sm text-xs font-semibold">
          <span className="bg-[#0b2d7a] text-white text-[10px] px-2.5 py-1 rounded-full font-extrabold tracking-widest">
            PLANOS
          </span>
        </div>
        <h2 className="mt-4 text-[28px] sm:text-[34px] lg:text-[40px] font-extrabold leading-[0.98] tracking-[-0.02em] text-[#0b2d7a]">
          Duas soluções para cada fase do seu negócio
        </h2>
        <p className="mt-3 text-[14px] text-[#4a5a7a] max-w-[600px] mx-auto">
          Escolha o plano que acompanha o seu crescimento. Pode começar simples e evoluir depois.
        </p>
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        {/* PLANO 01 - Essencial One-Page */}
        <div className="relative bg-white border border-[#e6ecfa] rounded-2xl p-6 lg:p-7 overflow-hidden hover:shadow-[0_20px_50px_rgba(6,30,90,0.15)] transition-all duration-300">
          <Badge>PLANO 01</Badge>
          <h3 className="mt-3 text-[24px] font-extrabold text-[#044ac8]">Essencial One-Page</h3>
          <p className="text-[13px] text-[#4a5a7a] mt-1 leading-relaxed">
            Um site de uma só página onde o cliente encontra tudo sobre o seu serviço. Ideal para
            profissionais e prestadores de serviços.
          </p>
          <div className="mt-5 space-y-4">
            <PlanFeature
              icon="🎨"
              title="Design moderno e responsivo"
              items={[
                'Adapta-se ao telemóvel, tablet e computador',
                'Visual profissional que transmite confiança',
              ]}
            />
            <PlanFeature
              icon="📄"
              title="Apresentação do seu negócio/serviço"
              items={[
                'Secções: Sobre, Serviços, Contacto, WhatsApp',
                'Conteúdo optimizado para conversão',
              ]}
            />
            <PlanFeature
              icon="📱"
              title="Formulário de contacto / WhatsApp"
              items={[
                'Botão flutuante WhatsApp sempre visível',
                'Formulário simples para captar leads',
              ]}
            />
            <PlanFeature
              icon="🌐"
              title="Domínio + Hospedagem (1 ano)"
              items={['Domínio .co.ao ou .com incluído', 'Hospedagem de alta velocidade + SSL']}
            />
            <PlanFeature
              icon="✉"
              title="E-mail profissional (1 conta)"
              items={['nome@suaempresa.co.ao', 'Acesso via Gmail, Outlook, Webmail, telemóvel']}
            />
          </div>
          <div className="mt-6 inline-flex items-center gap-2.5 bg-[#f3f7ff] border border-[#d6e2ff] rounded-xl px-3 py-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#044ac8] text-white grid place-items-center">
              🚀
            </span>
            <div className="leading-tight">
              <b className="text-xs text-[#0b2d7a]">Simples, profissional</b>
              <div className="text-xs text-[#4a5a7a]">e com resultados.</div>
            </div>
          </div>
          <a
            href="#contacto"
            className="mt-4 w-full lg:w-auto inline-flex bg-[#0b2d7a] text-white text-sm font-bold px-6 py-3 rounded-full hover:bg-[#0a245f] transition justify-center"
          >
            Escolher Essencial →
          </a>
        </div>

        {/* PLANO 02 - Ecossistema Pro */}
        <div className="relative bg-gradient-to-br from-[#001342] via-[#0a2460] to-[#0e368a] border border-[#12307a] rounded-2xl p-6 lg:p-7 text-white overflow-hidden hover:shadow-[0_20px_50px_rgba(0,19,66,0.35)] transition-all duration-300">
          <div className="absolute top-4 right-4 text-[10px] font-bold tracking-widest bg-white/10 border border-white/15 px-2.5 py-1 rounded-full">
            ★ MAIS PEDIDO
          </div>
          <Badge dark>PLANO 02</Badge>
          <h3 className="mt-3 text-[24px] font-extrabold">
            Ecossistema <span className="text-[#3ea0ff]">Pro</span>
          </h3>
          <p className="text-[13px] text-[#b9c7e8] mt-1 leading-relaxed">
            Um site completo, com várias páginas, para empresas que querem mostrar mais e crescer.
          </p>
          <div className="mt-5 space-y-4">
            <PlanFeature
              icon="📚"
              title="Até 5 páginas"
              description="Home, Sobre, Serviços, Portfólio, Contacto, etc."
              items={[
                'Estrutura multipáginas para SEO',
                'Cada serviço com a sua página dedicada',
                'Navegação intuitiva e profissional',
              ]}
            />
            <PlanFeature
              icon="🎨"
              title="Design personalizado e responsivo"
              items={['Identidade visual única da sua marca', 'Adapta-se a todos os dispositivos']}
            />
            <PlanFeature
              icon="🔗"
              title="Integração com WhatsApp e redes sociais"
              items={[
                'Botão flutuante + links rastreáveis',
                'Instagram, Facebook, LinkedIn integrados',
              ]}
            />
            <PlanFeature
              icon="🌐"
              title="Domínio + Hospedagem (1 ano)"
              items={['Domínio .co.ao ou .com incluído', 'Hospedagem premium + SSL + backups']}
            />
            <PlanFeature
              icon="✉"
              title="E-mails corporativos (até 10 contas)"
              items={['equipa@suaempresa.co.ao', 'Acesso multi-dispositivo com sincronização']}
            />
            <PlanFeature
              icon="🛡"
              title="Suporte técnico contínuo"
              items={[
                'Acompanhamento após lançamento',
                'Ajustes, atualizações e formação incluídos',
              ]}
            />
          </div>
          <div className="mt-6 inline-flex items-center gap-2.5 bg-white/10 border border-white/15 rounded-xl px-3 py-2.5 backdrop-blur">
            <span className="w-8 h-8 rounded-lg bg-white/15 border border-white/15 grid place-items-center text-sm">
              ▅
            </span>
            <div className="leading-tight">
              <b className="text-xs">Mais páginas. Mais alcance.</b>
              <div className="text-xs text-[#b9c7e8]">Mais oportunidades.</div>
            </div>
          </div>
          <a
            href="#contacto"
            className="mt-4 w-full lg:w-auto inline-flex bg-[#3ea0ff] hover:bg-[#2a90f0] text-[#001342] text-sm font-extrabold px-6 py-3 rounded-full transition justify-center"
          >
            Escolher Pro →
          </a>
        </div>
      </div>
    </section>
  )
}
