import ContactForm from './ContactForm.jsx'
import { motion } from 'framer-motion'

export default function Cta() {
  return (
    <section id="contacto" className="max-w-[1160px] mx-auto px-5 mt-6">
      <div className="bg-gradient-to-r from-[#001342] via-[#0030a0] to-[#0070ff] rounded-[24px] p-6 md:p-7 lg:p-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(600px_300px_at_80%_20%,rgba(255,255,255,0.12),transparent_70%)]" />
        
        {/* Decorative elements */}
        <motion.div
          className="absolute -top-10 -right-10 w-[200px] h-[200px] rounded-full bg-white/5 blur-3xl"
          initial={{ scale: 0.8 }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-10 -left-10 w-[150px] h-[150px] rounded-full bg-[#3ea0ff]/10 blur-3xl"
          initial={{ scale: 0.8 }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />

        <div className="relative lg:grid lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-12 items-start">
          {/* Left side - Promotional content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative flex flex-col items-center lg:items-start text-center lg:text-left pt-2 lg:pt-8"
          >
            <div className="inline-flex items-center gap-3.5 mb-6">
              <motion.span
                animate={{ rotate: [-12, 12, -12] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="w-12 h-12 rounded-full bg-white/15 border border-white/20 grid place-items-center text-xl"
              >
                ➤
              </motion.span>
              <div>
                <div className="text-xl md:text-2xl lg:text-3xl font-extrabold leading-tight text-white">
                  Peça o seu orçamento
                  <br />
                  <span className="text-[#7cc4ff]">hoje mesmo!</span>
                </div>
                <div className="text-xs text-white/80 mt-2">
                  Resposta em até 2 horas úteis · Sem compromisso
                </div>
              </div>
            </div>

            <motion.div
              className="hidden lg:block w-px h-12 bg-white/20 my-6"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              style={{ transformOrigin: 'top' }}
            />

            <div className="flex flex-col sm:flex-row gap-3 w-full justify-center lg:justify-start">
              <motion.a
                href="https://wa.me/244936356778"
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#25D366] hover:bg-[#1ebe5a] text-white font-extrabold text-sm px-6 py-3.5 rounded-full inline-flex items-center justify-center gap-2 transition-all shadow-[0_8px_24px_rgba(37,211,102,0.3)]"
              >
                <span className="text-lg">✆</span>
                <span>WhatsApp — 936 356 778</span>
              </motion.a>
              <motion.a
                href="mailto:geral@salasolucoes.com"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white hover:bg-[#eef4ff] text-[#0b2d7a] font-bold text-sm px-6 py-3.5 rounded-full inline-flex items-center justify-center gap-2 transition-all shadow-[0_8px_24px_rgba(255,255,255,0.2)]"
              >
                <span className="text-lg">✉</span>
                <span>geral@salasolucoes.com</span>
              </motion.a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3 md:gap-4">
              {[
                { icon: '🔒', label: 'Dados protegidos (LGPD)' },
                { icon: '⚡', label: 'Resposta < 2h úteis' },
                { icon: '🤝', label: 'Sem compromisso' },
                { icon: '🇦🇴', label: 'Equipa em Luanda' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-white transition-colors"
                >
                  <span className="w-6 h-6 rounded-full bg-white/10 border border-white/15 grid place-items-center text-[11px]">{item.icon}</span>
                  {item.label}
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-10 pt-8 border-t border-white/15 w-full max-w-md"
            >
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { value: '240+', label: 'Projectos' },
                  { value: '98%', label: 'Satisfação' },
                  { value: '2h', label: 'Resposta média' },
                ].map((stat, i) => (
                  <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 + i * 0.1 }}>
                    <div className="text-2xl md:text-3xl font-extrabold text-white leading-none">{stat.value}</div>
                    <div className="text-xs text-white/60 mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
            className="relative w-full"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}