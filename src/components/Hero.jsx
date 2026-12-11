export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f0f4ff] pt-[106px] lg:pt-[114px]">
      <img
        src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover object-center"
        onError={(e) => {
          e.currentTarget.style.background = '#dbe6ff'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/45 to-transparent lg:via-white/25 pointer-events-none" />
      <div className="relative max-w-[1160px] mx-auto px-5 pt-8 lg:pt-14 pb-12 lg:pb-16">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full bg-[#0a7bff]/10 blur-3xl animate-pulse" />
          <div
            className="absolute -bottom-20 -left-20 w-[300px] h-[300px] rounded-full bg-[#044ac8]/08 blur-3xl animate-pulse"
            style={{ animationDelay: '1s' }}
          />
          <div
            className="absolute top-1/2 left-1/4 w-[200px] h-[200px] rounded-full bg-[#4da0ff]/06 blur-3xl animate-pulse"
            style={{ animationDelay: '2s' }}
          />
        </div>
        <div className="relative flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-[640px] lg:max-w-[540px]">
            <div className="inline-flex items-center gap-2 bg-white border border-[#d6e2ff] rounded-full pl-1 pr-3 py-1 shadow-sm text-xs font-semibold">
              <span className="bg-[#0b2d7a] text-white text-[10px] px-2.5 py-1 rounded-full font-extrabold tracking-widest">
                NOVO
              </span>
              <span className="text-[#0b2d7a]">Domínio .co.ao + hospedagem 1 ano inclusos</span>
            </div>
            <h1 className="mt-5 text-[32px] sm:text-[38px] lg:text-[48px] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#0b2d7a]">
              Tecnologia simples,
              <br />
              explicada para todos.
              <br />
              <span className="relative inline-block text-[#044ac8]">
                Software, consultoria e infraestruturas.
                <span className="absolute left-0 right-0 -bottom-2 h-[10px] bg-gradient-to-r from-[#0a7bff] to-[#4da0ff] rounded-full -skew-x-6 -z-10 opacity-90" />
              </span>
            </h1>
            <p className="mt-6 text-[15px] leading-6 text-[#4a5a7a] max-w-[440px]">
              Ajudamos empresas a usar computador, internet e telemóvel para trabalhar melhor,
              vender mais e comunicar com clientes — sem precisar de ser especialista em tecnologia.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#planos"
                className="bg-[#044ac8] hover:bg-[#0339a8] text-white font-bold text-sm px-7 py-3.5 rounded-full shadow-[0_12px_28px_rgba(4,74,200,0.28)] transition inline-flex items-center gap-2"
              >
                Peça o seu orçamento{' '}
                <span className="bg-white/20 rounded-full w-6 h-6 grid place-items-center text-xs">
                  →
                </span>
              </a>
              <a
                href="#processo"
                className="bg-white border border-[#d6e2ff] hover:border-[#0b2d7a] text-[#0b2d7a] font-semibold text-sm px-6 py-3.5 rounded-full inline-flex items-center gap-2"
              >
                Ver como funciona
              </a>
            </div>
            <div className="mt-7 flex items-center gap-4">
              <div className="flex -space-x-2">
                {[11, 32, 14, 29].map((n) => (
                  <img
                    key={n}
                    src={`https://i.pravatar.cc/100?img=${n}`}
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                    alt=""
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <span className="text-[#f59e0b]">★★★★★</span>{' '}
                  <span className="text-[#0b2d7a]">4.9/5</span>{' '}
                  <span className="font-medium text-[#4a5a7a]">· 240+ projetos entregues</span>
                </div>
                <div className="text-[11px] text-[#6b7a9a]">
                  Empresas em Angola e Portugal confiam na Sala Dev Soluções
                </div>
              </div>
            </div>
          </div>
          <div className="hidden lg:block w-full lg:w-[480px]">
            <div className="relative">
              <div className="relative bg-white rounded-2xl shadow-[0_40px_80px_rgba(6,30,90,0.18)] border border-[#e8eef7] overflow-hidden">
                <div className="h-12 px-4 flex items-center justify-between bg-[#f7f9fd] border-b border-[#e6ecf7]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                    <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                    <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="flex-1 mx-8 max-w-[320px]">
                    <div className="h-8 bg-white border border-[#e3eaf6] rounded-lg flex items-center px-3 text-[11px] text-[#6b7a9a]">
                      <span className="text-[#2ecc71] text-[12px] mr-2">🔒</span>
                      <span>www.seunegocio.co.ao</span>
                    </div>
                  </div>
                  <div className="w-12" />
                </div>
                <div className="bg-[#f8faff] p-4">
                  <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                    alt="Preview do website Sala Soluções"
                    className="w-full rounded-xl shadow-[0_8px_30px_rgba(6,30,90,0.12)] border border-[#e8eef7]"
                    style={{ aspectRatio: '16/10' }}
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 -left-4 lg:-left-6 w-full max-w-[380px]">
                <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl border border-[#e8eef7] shadow-[0_20px_50px_rgba(6,30,90,0.08)] p-5 lg:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-[#1f9d55] animate-pulse" />
                    <span className="text-[11px] font-semibold text-[#1f9d55] tracking-wide">
                      RESULTADOS REAIS
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="bg-[#f3f7ff] rounded-xl p-4 text-center">
                      <div className="text-[24px] lg:text-[28px] font-extrabold text-[#0b2d7a] leading-none">
                        +142%
                      </div>
                      <div className="text-[10px] text-[#5a6a8a] mt-1">Leads qualificados</div>
                    </div>
                    <div className="bg-[#f3f7ff] rounded-xl p-4 text-center">
                      <div className="text-[24px] lg:text-[28px] font-extrabold text-[#0b2d7a] leading-none">
                        0.7s
                      </div>
                      <div className="text-[10px] text-[#5a6a8a] mt-1">Tempo de carregamento</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="bg-[#f3f7ff] rounded-xl p-4 text-center">
                      <div className="text-[24px] lg:text-[28px] font-extrabold text-[#0b2d7a] leading-none">
                        98
                      </div>
                      <div className="text-[10px] text-[#5a6a8a] mt-1">PageSpeed Score</div>
                    </div>
                    <div className="bg-[#f3f7ff] rounded-xl p-4 text-center">
                      <div className="text-[24px] lg:text-[28px] font-extrabold text-[#0b2d7a] leading-none">
                        99.9%
                      </div>
                      <div className="text-[10px] text-[#5a6a8a] mt-1">Uptime garantido</div>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-[#e8eef7]">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#5a6a8a]">Clientes ativos</span>
                      <span className="font-bold text-[#0b2d7a]">240+</span>
                    </div>
                    <div className="mt-2 h-2 bg-[#e8eef7] rounded-full overflow-hidden">
                      <div className="h-full w-[85%] bg-gradient-to-r from-[#0a7bff] to-[#4da0ff] rounded-full" />
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-[10px] text-[#6b7a9a]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1f9d55]" />
                      <span>Resultados baseados em projectos entregues 2024</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
