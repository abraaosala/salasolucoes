import { motion } from 'framer-motion'

function Badge({ children, variant = 'default' }) {
  const variants = {
    default: 'bg-[#044ac8] text-white',
    dark: 'bg-[#2ea0ff] text-white',
    accent: 'bg-[#f59e0b] text-white',
    outline: 'bg-transparent text-[#044ac8] border border-[#044ac8]',
  }
  return (
    <span className={`inline-flex items-center text-[9px] font-extrabold tracking-[0.1em] px-2.5 py-1 rounded-full ${variants[variant]}`}>
      {children}
    </span>
  )
}

function PlanFeature({ icon, title, items, highlight, dark }) {
  const iconBg = dark ? 'bg-[#044ac8]' : 'bg-[#f3f7ff]'
  const iconColor = dark ? 'text-white' : 'text-[#044ac8]'
  // Mesmo peso visual dos cards claros: cores sólidas, sem transparência que some no gradiente
  const titleColor = dark ? 'text-white' : 'text-[#0b2d7a]'
  const itemColor = dark ? 'text-white' : 'text-[#5a6a8a]'
  const bulletColor = dark ? 'text-white' : 'text-[#044ac8]'
  const borderColor = highlight
    ? 'border-[#044ac8]/40'
    : dark
    ? 'border-white/10 hover:border-[#3ea0ff]/30'
    : 'border-[#eef2fa] hover:border-[#044ac8]/30'
  const bgColor = highlight
    ? dark
      ? 'bg-white/10'
      : 'bg-[#f3f7ff]/50'
    : 'bg-transparent'

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      className={`rounded-lg p-3 border transition-all duration-200 ${borderColor} ${bgColor}`}
    >
      <div className="flex items-center gap-2 mb-1.5">
        <span className={`w-6 h-6 rounded grid place-items-center shrink-0 text-lg ${iconBg} ${iconColor}`} style={{ fontFamily: 'inherit' }}>
          {icon}
        </span>
        <div className={`text-[11px] font-bold truncate ${titleColor}`}>{title}</div>
      </div>
      <ul className={`space-y-1 text-[10px] ${itemColor}`}>
        {items.slice(0, 2).map((item, i) => (
          <li key={i} className="flex gap-1.5 items-center">
            <span className={`w-3 h-3 mt-0.5 shrink-0 ${bulletColor} text-[8px]`}>•</span>
            <span className="truncate">{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

const plans = [
  {
    id: 'starter',
    number: 'PLANO 00',
    badgeVariant: 'outline',
    name: 'Starter',
    subtitle: 'Presença digital mínima',
    price: { from: '25.000', period: '/mês' },
    cta: 'Começar Starter',
    ctaVariant: 'outline',
    popular: false,
    gradient: 'from-white to-[#fafbff]',
    border: 'border-[#e6ecfa]',
    textColor: 'text-[#0b2d7a]',
    isDark: false,
    features: [
      { icon: '🌐', title: 'Landing Page One-Page', items: ['Até 3 secções', 'Responsivo mobile-first'] },
      { icon: '📱', title: 'WhatsApp Integrado', items: ['Botão flutuante', 'Link direto p/ conversa'] },
      { icon: '🌍', title: 'Domínio .co.ao (1 ano)', items: ['Registro incluído', 'DNS gerido'] },
      { icon: '🔒', title: 'SSL + Hospedagem Básica', items: ['Let\'s Encrypt', '5 GB SSD'] },
    ],
    highlights: ['Freelancers e micro-negócios', 'Setup em 5 dias'],
  },
  {
    id: 'essencial',
    number: 'PLANO 01',
    badgeVariant: 'default',
    name: 'Essencial',
    subtitle: 'Site completo numa página',
    price: { from: '45.000', period: '/mês' },
    cta: 'Escolher Essencial',
    ctaVariant: 'primary',
    popular: false,
    gradient: 'from-white to-[#fafbff]',
    border: 'border-[#e6ecfa]',
    textColor: 'text-[#0b2d7a]',
    isDark: false,
    features: [
      { icon: '🎨', title: 'Design Moderno Responsivo', items: ['Mobile, tablet, desktop', 'Visual profissional'] },
      { icon: '📄', title: 'Apresentação Completa', items: ['Hero, Sobre, Serviços, Contacto', 'SEO on-page'] },
      { icon: '📱', title: 'Formulário + WhatsApp', items: ['Botão flutuante', 'Validação inteligente'] },
      { icon: '🌐', title: 'Domínio + Hospedagem (1 ano)', items: ['.co.ao ou .com', 'SSL + backups diários'] },
    ],
    highlights: ['Entrega em 10 dias', 'Revisões ilimitadas'],
  },
  {
    id: 'pro',
    number: 'PLANO 02',
    badgeVariant: 'default',
    name: 'Ecossistema Pro',
    subtitle: 'Site multipáginas escalável',
    price: { from: '85.000', period: '/mês' },
    cta: 'Escolher Pro',
    ctaVariant: 'primary',
    popular: true,
    gradient: 'from-white to-[#fafbff]',
    border: 'border-[#e6ecfa]',
    textColor: 'text-[#0b2d7a]',
    isDark: false,
    features: [
      { icon: '📚', title: 'Até 10 Páginas', items: ['Multipáginas p/ SEO', 'Blog com categorias'] },
      { icon: '🎨', title: 'Design Personalizado', items: ['Identidade única', 'Animações + dark mode'] },
      { icon: '🔗', title: 'Integrações Avançadas', items: ['WhatsApp Business API', 'GA4, Pixel, GTM'] },
      { icon: '🌐', title: 'Hospedagem Premium', items: ['NVMe + CDN Cloudflare', 'Staging environment'] },
    ],
    highlights: ['Gestor de projecto', 'Migração grátis'],
  },
  {
    id: 'enterprise',
    number: 'PLANO 03',
    badgeVariant: 'accent',
    name: 'Enterprise',
    subtitle: 'Plataforma digital completa',
    price: { from: '185.000', period: '/mês' },
    cta: 'Falar c/ Especialista',
    ctaVariant: 'accent',
    popular: false,
    gradient: 'from-white to-[#fafbff]',
    border: 'border-[#e6ecfa]',
    textColor: 'text-[#0b2d7a]',
    isDark: false,
    features: [
      { icon: '🛒', title: 'E-commerce Nativo', items: ['Até 500 produtos', 'MB Way, Multibanco, Visa'] },
      { icon: '👥', title: 'Área de Cliente', items: ['Login 2FA', 'Histórico + tickets'] },
      { icon: '🔌', title: 'ERP/CRM/Automação', items: ['Primavera, Sage, Odoo', 'Zapier, Make, Webhooks'] },
      { icon: '🌐', title: 'Infraestrutura Dedicada', items: ['VPS gerido 4 vCPU', 'SLA 99.95% 24/7'] },
    ],
    highlights: ['Equipa dedicada', 'Desconto 15% anual'],
  },
]

const ctaStyles = {
  primary: 'bg-[#0b2d7a] hover:bg-[#0a245f] text-white shadow-[0_8px_20px_rgba(4,74,200,0.25)]',
  accent: 'bg-[#f59e0b] hover:bg-[#d97706] text-white shadow-[0_8px_20px_rgba(245,158,11,0.25)]',
  outline: 'bg-transparent border-2 border-[#044ac8] text-[#044ac8] hover:bg-[#044ac8] hover:text-white',
}

const comparisonRows = [
  { label: 'Páginas', values: ['1 (Landing)', '1 (One-Page)', 'Até 10', 'Ilimitadas'] },
  { label: 'E-commerce', values: ['—', '—', '—', '✓ Completo'] },
  { label: 'Área Cliente', values: ['—', '—', '—', '✓'] },
  { label: 'Integrações', values: ['—', '—', 'Básicas', 'Avançadas'] },
  { label: 'E-mails', values: ['1', '2', 'Até 20', 'Ilimitados'] },
  { label: 'Hospedagem', values: ['Básica', 'Standard', 'Premium CDN', 'VPS Dedicado'] },
  { label: 'Suporte', values: ['E-mail 48h', 'E-mail 24h', 'SLA + Gestor', 'CSM Dedicado'] },
  { label: 'Setup', values: ['5 dias', '10 dias', '20 dias', '30 dias'] },
]

export default function Plans() {
  return (
    <section id="planos" className="max-w-[1160px] mx-auto px-5 mt-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center gap-2 bg-white border border-[#d6e2ff] rounded-full pl-1 pr-3 py-1 shadow-sm text-xs font-semibold">
          <span className="bg-[#0b2d7a] text-white text-[9px] px-2 py-1 rounded-full font-extrabold tracking-widest">PLANOS</span>
        </div>
        <h2 className="mt-3 text-[24px] sm:text-[30px] lg:text-[34px] font-extrabold leading-[0.98] tracking-[-0.02em] text-[#0b2d7a]">
          Quatro soluções para cada fase do seu negócio
        </h2>
        <p className="mt-2 text-[13px] text-[#5a6a8a] max-w-[560px] mx-auto">
          Do cartão de visita digital à plataforma enterprise. Escolha o plano que acompanha o seu crescimento.
        </p>
      </motion.div>

      {/* Comparison table (desktop) */}
      <div className="hidden lg:block overflow-x-auto mb-6 rounded-lg border border-[#e6ecfa] bg-white">
        <table className="w-full text-[11px]">
          <thead>
            <tr className="bg-[#f7f9ff] border-b border-[#e6ecfa]">
              <th className="px-3 py-2 text-left font-semibold text-[#0b2d7a]">Funcionalidade</th>
              {plans.map((plan) => (
                <th key={plan.id} className={`px-3 py-2 text-center font-bold ${plan.textColor}`}>
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row, i) => (
              <tr key={row.label} className={i % 2 === 0 ? 'bg-white' : 'bg-[#fafbff]'} >
                <td className="px-3 py-2 font-medium text-[#0b2d7a] border-r border-[#e6ecfa] whitespace-nowrap">{row.label}</td>
                {row.values.map((val, j) => (
                  <td key={j} className={`px-3 py-2 text-center ${plans[j].textColor} ${j === 2 ? 'font-semibold' : ''}`}>
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {plans.map((plan, index) => {
          const isPopular = plan.popular
          const cardGradient = isPopular ? 'from-[#044ac8] via-[#0b2d7a] to-[#044ac8]' : plan.gradient
          const cardBorder = isPopular ? 'border-[#044ac8]' : plan.border
          const cardShadow = isPopular ? 'hover:shadow-[0_20px_50px_rgba(4,74,200,0.25)] shadow-[0_8px_24px_rgba(4,74,200,0.15)]' : 'hover:shadow-[0_16px_40px_rgba(6,30,90,0.1)]'
          const cardScale = isPopular ? 'hover:scale-[1.02]' : ''
          const topBar = isPopular ? 'h-1.5 bg-gradient-to-r from-[#3ea0ff] via-[#044ac8] to-[#3ea0ff]' : 'h-0.5 bg-gradient-to-r from-[#044ac8] to-[#3ea0ff] opacity-60'
          const badgeBg = isPopular ? 'bg-white text-[#044ac8]' : 'bg-[#044ac8] text-white'
          const badgeShadow = isPopular ? 'shadow-[0_2px_8px_rgba(255,255,255,0.3)]' : 'shadow-[0_2px_8px_rgba(4,74,200,0.3)]'

          return (
            <motion.article
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className={`relative rounded-xl p-4 lg:p-5 overflow-hidden transition-all duration-300 ${cardScale} ${cardShadow} ${cardGradient} ${cardBorder} ${plan.textColor}`}
            >
              {isPopular && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 + index * 0.08, type: 'spring', damping: 18 }}
                  className={`absolute top-3 right-3 text-[8px] font-bold tracking-widest px-2 py-0.5 rounded-full ${badgeBg} ${badgeShadow}`}
                >
                  ⭐ MAIS ESCOLHIDO
                </motion.div>
              )}

              <div className={`absolute top-0 left-0 right-0 ${topBar}`} />

            <Badge variant={plan.badgeVariant}>{plan.number}</Badge>
            <h3 className="mt-2 text-[18px] font-extrabold">{plan.name}</h3>
            <p className={`mt-0.5 text-[10px] font-medium ${plan.isDark ? 'text-white' : 'text-[#5a6a8a]'}`}>{plan.subtitle}</p>

            <div className="mt-4 space-y-2">
              {plan.features.map((feature, i) => (
                <PlanFeature
                  key={feature.title}
                  {...feature}
                  highlight={plan.popular && i === 0}
                  dark={plan.isDark}
                />
              ))}
            </div>

            <div className="mt-3 space-y-1.5">
              {plan.highlights.map((h, i) => (
                <motion.div
                  key={h}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.04 }}
                  className={`flex items-center gap-1.5 text-[10px] ${plan.isDark ? 'text-white' : 'text-[#5a6a8a]'}`}
                >
                  <span className="w-3 h-3 shrink-0 flex-shrink-0">
                    <svg className={`w-3 h-3 ${plan.isDark ? 'text-[#3ea0ff]' : 'text-[#1f9d55]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className={`${plan.isDark ? 'text-white' : 'text-[#5a6a8a]'} font-medium`}>{h}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              onClick={() => {
                window.location.hash = `contacto?plano=${plan.id}`
                setTimeout(() => {
                  const section = document.getElementById('contacto')
                  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }, 50)
              }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className={`mt-4 w-full lg:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full font-extrabold text-[12px] transition-all duration-200 ${ctaStyles[plan.ctaVariant]}`}
            >
              {plan.cta}
              <span className="bg-white/20 rounded-full w-4 h-4 grid place-items-center text-[10px]">→</span>
            </motion.button>
          </motion.article>
        )
        })}
      </div>

      {/* Mobile comparison (accordion) */}
      <div className="lg:hidden mt-6">
        <details className="bg-white border border-[#e6ecfa] rounded-lg overflow-hidden">
          <summary className="px-4 py-3 bg-[#f7f9ff] cursor-pointer flex items-center justify-between font-semibold text-[13px] text-[#0b2d7a]">
            Ver tabela comparativa
            <svg className="w-4 h-4 text-[#044ac8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="overflow-x-auto p-3">
            <table className="w-full text-[10px]">
              <thead>
                <tr className="border-b border-[#e6ecfa]">
                  <th className="px-2 py-1.5 text-left font-semibold text-[#0b2d7a]">Funcionalidade</th>
                  {plans.map((plan) => (
                    <th key={plan.id} className={`px-2 py-1.5 text-center font-bold ${plan.textColor}`}>
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 0 ? 'bg-white' : 'bg-[#fafbff]'} >
                    <td className="px-2 py-1.5 font-medium text-[#0b2d7a] border-r border-[#e6ecfa] whitespace-nowrap">{row.label}</td>
                    {row.values.map((val, j) => (
                      <td key={j} className={`px-2 py-1.5 text-center ${plans[j].textColor} ${j === 2 ? 'font-semibold' : ''}`}>
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        className="mt-6 text-center text-[12px] text-[#6b7a9a]"
      >
        Todos incluem: domínio .co.ao/.com (1 ano), SSL, hospedagem, e-mails, suporte e formação.
        <br />
        <a href="#contacto" className="text-[#044ac8] hover:underline font-medium">Precisa à medida?</a> Falamos sem compromisso.
      </motion.p>
    </section>
  )
}