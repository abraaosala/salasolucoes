import { useState, useRef, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { useToast } from '../lib/toast.jsx'
import { submitQuoteRequest } from '../lib/api.js'

const phoneRegex = /^[\d\s\-\+\(\)]{7,}$/

const schema = z.object({
  nome: z.string({ error: 'Nome é obrigatório' }).min(2, 'Nome deve ter pelo menos 2 caracteres').max(100),
  email: z.string({ error: 'E-mail é obrigatório' }).email('E-mail inválido'),
  telefone: z.string({ error: 'Telefone é obrigatório' }).regex(phoneRegex, 'Telefone inválido. Ex: +244 9XX XXX XXX'),
  empresa: z.string().max(100).optional().or(z.literal('')).default(''),
  plano: z.enum(['starter', 'essencial', 'pro', 'enterprise', 'personalizado'], {
    error: () => ({ message: 'Selecione um plano' }),
  }),
  mensagem: z.string({ error: 'Mensagem é obrigatória' }).min(20, 'Descreva o projecto com pelo menos 20 caracteres').max(2000),
  consent: z.literal(true, { error: () => ({ message: 'Deve aceitar a política de privacidade' }) }),
})

const planoOptions = [
  { value: 'starter', label: 'Plano 00 — Starter', description: 'Landing page, domínio .co.ao, 1 e-mail, WhatsApp' },
  { value: 'essencial', label: 'Plano 01 — Essencial One-Page', description: 'Site one-page completo, 2 e-mails, formulário inteligente, SEO' },
  { value: 'pro', label: 'Plano 02 — Ecossistema Pro', description: 'Até 10 páginas, blog, integrações avançadas, 20 e-mails, SLA' },
  { value: 'enterprise', label: 'Plano 03 — Enterprise & E-commerce', description: 'Loja online, área cliente, ERP/CRM, VPS dedicado, CSM' },
  { value: 'personalizado', label: 'Outro / Personalizado', description: 'Necessidades específicas, apps, migrações, automações' },
]

const fieldConfig = [
  { name: 'nome', label: 'Nome completo', type: 'text', placeholder: 'João Silva', icon: '👤', required: true, autoComplete: 'name' },
  { name: 'email', label: 'E-mail profissional', type: 'email', placeholder: 'joao@empresa.co.ao', icon: '✉', required: true, autoComplete: 'email' },
  { name: 'telefone', label: 'WhatsApp / Telefone', type: 'tel', placeholder: '+244 9XX XXX XXX', icon: '📱', required: true, autoComplete: 'tel' },
  { name: 'empresa', label: 'Empresa (opcional)', type: 'text', placeholder: 'Nome da empresa', icon: '🏢', required: false, autoComplete: 'organization' },
]

export default function ContactForm({ className = '', prefill = {} }) {
  const { toast } = useToast()
  const [status, setStatus] = useState('idle')
  const [focusedField, setFocusedField] = useState(null)
  const formRef = useRef(null)
  const firstErrorRef = useRef(null)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting, dirtyFields },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      nome: '',
      email: '',
      telefone: '',
      empresa: '',
      plano: 'essencial',
      mensagem: '',
      consent: false,
      ...prefill,
    },
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  })

  // Validação tratada pelo react-hook-form + zod no submit
  const watchedPlano = watch('plano')

  // Ler plano da URL (#contacto?plano=pro) - depois do useForm
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      const match = hash.match(/[?&]plano=([^&]+)/)
      if (match) {
        const planId = match[1]
        const validPlans = ['starter', 'essencial', 'pro', 'enterprise', 'personalizado']
        if (validPlans.includes(planId)) {
          setValue('plano', planId, { shouldValidate: true })
          // Scroll para a seção de contacto
          const section = document.getElementById('contacto')
          if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        }
      }
    }

    // Executa no mount
    handleHashChange()

    // Escuta mudanças no hash (cliques nos botões dos planos)
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [setValue])

  // Auto-focus first invalid field on submit attempt
  useEffect(() => {
    if (firstErrorRef.current) {
      firstErrorRef.current.focus()
      firstErrorRef.current = null
    }
  }, [status])

  const onInvalid = (formErrors) => {
    const first = Object.values(formErrors)[0]
    toast({
      title: 'Verifique os campos',
      description: first?.message || 'Preencha todos os campos obrigatórios correctamente.',
      variant: 'error',
      duration: 5000,
    })
  }

  const onSubmit = async (data) => {
    setStatus('submitting')
    try {
      await submitQuoteRequest(data)
      setStatus('success')
      toast({
        title: 'Pedido enviado com sucesso!',
        description: 'Entraremos em contacto em até 2 horas úteis via WhatsApp ou e-mail.',
        variant: 'success',
        duration: 6000,
      })
      reset({ ...prefill, plano: 'essencial', consent: false })
    } catch (error) {
      setStatus('idle')
      toast({
        title: 'Erro ao enviar',
        description: error.message || 'Tente novamente ou contacte-nos directamente.',
        variant: 'error',
        duration: 6000,
      })
    }
  }

  const plano = watchedPlano
  const showEmpresa = ['pro', 'enterprise', 'personalizado'].includes(plano)

  return (
    <motion.form
      ref={formRef}
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      className={`bg-white/95 backdrop-blur-xl rounded-2xl border border-[#e8eef7] shadow-[0_20px_50px_rgba(6,30,90,0.08)] p-5 md:p-7 w-full max-w-lg mx-auto ${className}`}
      noValidate
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
      }}
    >
      <AnimatePresence mode="wait">
        {status === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="mb-6 p-5 bg-[#ecfdf3] border border-[#a7f3d0] rounded-xl text-center"
            role="status"
            aria-live="polite"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 15, stiffness: 200, delay: 0.1 }}
              className="w-14 h-14 rounded-full bg-[#1f9d55] grid place-items-center mx-auto mb-3"
            >
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </motion.div>
            <p className="font-semibold text-[#0b2d7a] text-base">Pedido recebido!</p>
            <p className="mt-1 text-sm text-[#1f9d55]">A nossa equipa vai analisar e responder em breve.</p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setStatus('idle')}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#044ac8] hover:text-[#033bb0]"
            >
              Fazer outro pedido
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-5">
        {/* Header */}
        <div className="text-center border-b border-[#eef2fa] pb-5">
          <div className="inline-flex items-center gap-2 bg-[#f3f7ff] border border-[#d6e2ff] rounded-full pl-1 pr-3 py-1 shadow-sm text-xs font-semibold mb-4">
            <span className="bg-[#0b2d7a] text-white text-[10px] px-2.5 py-1 rounded-full font-extrabold tracking-widest">ORÇAMENTO</span>
          </div>
          <h3 className="text-[24px] font-extrabold text-[#0b2d7a] leading-tight">Peça o seu orçamento</h3>
          <p className="mt-2 text-sm text-[#5a6a8a]">Resposta em até 2 horas úteis · Sem compromisso · Dados protegidos</p>
        </div>

        {/* Grid fields */}
        <div className="grid sm:grid-cols-2 gap-4">
          {fieldConfig.map((field) => {
            const error = errors[field.name]
            const isDirty = dirtyFields[field.name]
            const showError = error && (isDirty || status === 'submitting')
            const { ref: registerRef, ...registerProps } = register(field.name)

            return (
              <motion.div
                key={field.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: fieldConfig.indexOf(field) * 0.05 }}
                className={showEmpresa || field.name !== 'empresa' ? '' : 'hidden sm:block'}
              >
                <label
                  htmlFor={field.name}
                  className={`block text-xs font-semibold text-[#0b2d7a] mb-1.5 flex items-center gap-1.5 transition-colors ${
                    focusedField === field.name ? 'text-[#044ac8]' : ''
                  }`}
                >
                  <span className="text-base">{field.icon}</span>
                  {field.label} {field.required && <span className="text-[#ef4444]">*</span>}
                </label>
                <div className="relative">
                  <input
                    {...registerProps}
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    autoComplete={field.autoComplete}
                    disabled={isSubmitting || status === 'success'}
                    ref={(el) => {
                      registerRef(el)
                      if (showError && !firstErrorRef.current) firstErrorRef.current = el
                    }}
                    onFocus={() => setFocusedField(field.name)}
                    onBlur={(e) => {
                      registerProps.onBlur?.(e)
                      setFocusedField(null)
                    }}
                    className={`w-full bg-[#f7f9ff] border rounded-full px-4 py-3 text-sm outline-none transition-all duration-200 ${
                      showError
                        ? 'border-[#ef4444] focus:border-[#ef4444] focus:ring-2 focus:ring-[#ef4444]/20 bg-[#fef2f2]'
                        : focusedField === field.name
                        ? 'border-[#044ac8] ring-2 ring-[#044ac8]/20'
                        : 'border-[#e6ecfa] hover:border-[#d6e2ff] focus:border-[#044ac8] focus:ring-2 focus:ring-[#044ac8]/20'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                    aria-invalid={showError}
                    aria-describedby={showError ? `${field.name}-error` : undefined}
                  />
                  {showError && (
                    <motion.p
                      id={`${field.name}-error`}
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute -bottom-5 left-4 text-[11px] text-[#ef4444] font-medium"
                      role="alert"
                    >
                      {error.message}
                    </motion.p>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Plan selector */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <label className="block text-xs font-semibold text-[#0b2d7a] mb-2.5 flex items-center gap-1.5">
            <span className="text-base">📋</span>
            Plano de interesse <span className="text-[#ef4444]">*</span>
          </label>
          <div className="grid gap-3" role="radiogroup" aria-label="Selecionar plano">
            {planoOptions.map((opt) => (
              <motion.button
                key={opt.value}
                type="button"
                onClick={() => {
                  setValue('plano', opt.value, { shouldValidate: true })
                }}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className={`relative group p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                  plano === opt.value
                    ? 'border-[#044ac8] bg-[#eef4ff] shadow-[0_8px_24px_rgba(4,74,200,0.18)] ring-1 ring-[#044ac8]/30'
                    : 'border-[#e6ecfa] hover:border-[#044ac8]/50 hover:bg-[#fafbff]'
                }`}
                role="radio"
                aria-checked={plano === opt.value}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setValue('plano', opt.value, { shouldValidate: true })
                  }
                }}
              >
                <motion.div
                  animate={{ scale: plano === opt.value ? 1 : 0.9 }}
                  className={`absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full border-2 flex items-center justify-center shadow-sm transition-colors ${
                    plano === opt.value
                      ? 'bg-[#044ac8] border-[#044ac8]'
                      : 'border-[#c9d6f5] bg-white group-hover:border-[#044ac8]/60'
                  }`}
                >
                  {plano === opt.value ? (
                    <motion.svg
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                      className="w-3.5 h-3.5 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3.5}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </motion.svg>
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-[#c9d6f5]" />
                  )}
                </motion.div>
                <div className={`font-semibold text-sm transition-colors ${plano === opt.value ? 'text-[#044ac8]' : 'text-[#0b2d7a]'}`}>
                  {opt.label}
                </div>
                <div className="mt-1 text-xs text-[#5a6a8a]">{opt.description}</div>
              </motion.button>
            ))}
          </div>
          {errors.plano && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-[11px] text-[#ef4444] font-medium"
              role="alert"
            >
              {errors.plano.message}
            </motion.p>
          )}
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <label
            htmlFor="mensagem"
            className={`block text-xs font-semibold text-[#0b2d7a] mb-1.5 flex items-center gap-1.5 ${
              focusedField === 'mensagem' ? 'text-[#044ac8]' : ''
            }`}
          >
            <span className="text-base">💬</span>
            Descreva o seu projecto <span className="text-[#ef4444]">*</span>
          </label>
          <div className="relative">
            <textarea
              {...register('mensagem')}
              id="mensagem"
              name="mensagem"
              rows={5}
              placeholder="Conte-nos: tipo de negócio, objectivos, funcionalidades desejadas, prazo, referências..."
              disabled={isSubmitting || status === 'success'}
              onFocus={() => setFocusedField('mensagem')}
              onBlur={() => setFocusedField(null)}
              className={`w-full bg-[#f7f9ff] border rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200 resize-none ${
                errors.mensagem && (dirtyFields.mensagem || status === 'submitting')
                  ? 'border-[#ef4444] focus:border-[#ef4444] focus:ring-2 focus:ring-[#ef4444]/20 bg-[#fef2f2]'
                  : focusedField === 'mensagem'
                  ? 'border-[#044ac8] ring-2 ring-[#044ac8]/20'
                  : 'border-[#e6ecfa] hover:border-[#d6e2ff] focus:border-[#044ac8] focus:ring-2 focus:ring-[#044ac8]/20'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
              aria-invalid={errors.mensagem && (dirtyFields.mensagem || status === 'submitting')}
              aria-describedby={errors.mensagem ? 'mensagem-error' : undefined}
            />
            <div className="absolute bottom-2 right-3 text-[10px] text-[#8b9ab5]">
              {watch('mensagem')?.length || 0}/2000
            </div>
            {errors.mensagem && (dirtyFields.mensagem || status === 'submitting') && (
              <motion.p
                id="mensagem-error"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -bottom-5 left-4 text-[11px] text-[#ef4444] font-medium"
                role="alert"
              >
                {errors.mensagem.message}
              </motion.p>
            )}
          </div>
        </motion.div>

        {/* Consent */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-start gap-3 p-4 bg-[#fafbff] border border-[#eef2fa] rounded-xl">
            <div className="relative mt-0.5">
              <input
                {...register('consent')}
                type="checkbox"
                id="consent"
                name="consent"
                className="w-4 h-4 rounded border-[#d6e2ff] text-[#044ac8] focus:ring-2 focus:ring-[#044ac8]/20 cursor-pointer"
                aria-describedby="consent-error"
              />
              {errors.consent && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#ef4444] flex items-center justify-center"
                >
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.div>
              )}
            </div>
            <label htmlFor="consent" className="text-sm text-[#4a5a7a] leading-relaxed cursor-pointer">
              Li e concordo com a <a href="#" className="underline hover:text-[#044ac8] font-medium">Política de Privacidade</a> e autorizo o tratamento dos meus dados para efeitos de resposta a este pedido de orçamento.
              {errors.consent && <span className="text-[#ef4444] font-medium"> (obrigatório)</span>}
            </label>
          </div>
        </motion.div>

        {/* Submit button */}
        <motion.button
          type="submit"
          disabled={isSubmitting || status === 'success'}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-extrabold text-sm transition-all duration-200 ${
            isSubmitting || status === 'success'
              ? 'bg-[#044ac8]/60 cursor-not-allowed'
              : 'bg-[#044ac8] hover:bg-[#033bb0] shadow-[0_12px_28px_rgba(4,74,200,0.28)]'
          }`}
          aria-busy={isSubmitting}
        >
          {isSubmitting && (
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <motion.path
                animate={{ pathLength: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </motion.svg>
          )}
          {isSubmitting ? 'A enviar pedido...' : 'Enviar pedido de orçamento'}
          {!isSubmitting && (
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="bg-white/20 rounded-full w-6 h-6 grid place-items-center text-xs"
            >
              →
            </motion.span>
          )}
        </motion.button>

        <p className="text-center text-[11px] text-[#6b7a9a]">
          Ao enviar, concorda com a nossa{' '}
          <a href="#" className="underline hover:text-[#044ac8] font-medium">Política de Privacidade</a>
          {'. Dados usados apenas para responder ao seu pedido.'}
        </p>
      </div>
    </motion.form>
  )
}