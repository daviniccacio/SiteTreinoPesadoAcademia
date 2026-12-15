<template>
  <section id="instagram" class="py-16 sm:py-24 relative">
    <div class="mx-auto max-w-6xl min-[1367px]:max-w-none px-5 min-[1367px]:px-12 2xl:px-20">
      <div class="relative overflow-hidden rounded-2xl border border-border bg-surface/60 p-6 sm:p-10 lg:p-14">
        <div class="grid items-center gap-10 lg:grid-cols-12">

          <!-- Coluna Esquerda: Chamada e CTA -->
          <div class="space-y-5 lg:col-span-6">
            <span class="inline-block rounded-sm bg-primary/15 border border-primary/30 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-primary">
              Comunidade Oficial
            </span>

            <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase leading-[1.05] text-white">
              Faça parte do <span class="text-primary">movimento</span>
            </h2>

            <p class="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-lg">
              Acompanhe o dia a dia da <strong class="text-white">@treinopesadoa</strong> no Instagram: avisos de horários,
              dicas de execução, novidades da estrutura e a rotina de quem treina sério em São Mateus do Maranhão.
            </p>

            <div class="flex justify-center pt-2 lg:justify-start">
              <a
                href="https://www.instagram.com/treinopesadoa/"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2.5 rounded-sm bg-primary px-6 py-3.5 font-display text-xs sm:text-sm font-black uppercase tracking-wider text-primary-foreground transition-all hover:opacity-90 shadow-[0_0_20px_rgba(0,230,91,0.3)]"
              >
                <svg class="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>Seguir no Instagram</span>
              </a>
            </div>
          </div>

          <!-- Coluna Direita: Mockup de Smartphone -->
          <div class="flex justify-center lg:col-span-6">
            <div class="relative w-full max-w-[325px] rounded-[2.4rem] border-[6px] border-neutral-800 bg-background p-3.5 shadow-[0_20px_60px_rgba(0,0,0,0.75)] transition-transform duration-500 hover:rotate-0 sm:rotate-1">
              <!-- Dynamic Island -->
              <div class="mx-auto mb-3 h-4 w-24 rounded-full bg-neutral-900 border border-neutral-800"></div>

              <!-- Barra Superior do Perfil -->
              <div class="flex items-center justify-between border-b border-border/60 pb-2.5 mb-3">
                <span class="text-sm font-bold text-white tracking-tight">treinopesadoa</span>
                <svg class="h-4 w-4 text-muted-foreground" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="5" r="1.75" />
                  <circle cx="12" cy="12" r="1.75" />
                  <circle cx="12" cy="19" r="1.75" />
                </svg>
              </div>

              <!-- Avatar + Métricas Reais -->
              <div class="flex items-center gap-3.5 mb-2.5">
                <div class="h-16 w-16 shrink-0 rounded-full p-[2px] bg-gradient-to-tr from-primary via-emerald-400 to-lime-300">
                  <div class="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-background">
                    <img
                      src="/assets/img/logo-treino-pesado-icon.png"
                      alt="Treino Pesado Academia"
                      class="h-full w-full scale-110 object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <div class="grid flex-1 grid-cols-2 text-center">
                  <div>
                    <p class="text-xs font-bold text-white">3.009</p>
                    <p class="text-[10px] text-muted-foreground">seguidores</p>
                  </div>
                  <div>
                    <p class="text-xs font-bold text-white">2.676</p>
                    <p class="text-[10px] text-muted-foreground">seguindo</p>
                  </div>
                </div>
              </div>

              <!-- Bio Real -->
              <div class="mb-3 space-y-0.5 text-[11px] leading-snug">
                <p class="font-bold text-white">TREINO PESADO</p>
                <p class="text-muted-foreground">🏋️ Treino Pesado Academia</p>
                <p class="text-muted-foreground">🔥 Sem desculpas. Só resultados.</p>
                <p class="text-muted-foreground">💪 Emagrecimento • Hipertrofia • Condicionamento</p>
                <p class="text-muted-foreground">🎯 Seu objetivo é nossa prioridade</p>
              </div>

              <!-- Destaques Reais -->
              <div class="mb-3 grid grid-cols-4 gap-1.5 text-center">
                <div
                  v-for="item in highlights"
                  :key="item.label"
                  class="flex flex-col items-center gap-1"
                >
                  <div class="rounded-full p-[1.5px] bg-gradient-to-tr from-primary/70 to-neutral-700">
                    <div class="flex h-10 w-10 items-center justify-center rounded-full border border-background bg-surface text-[10px] font-display font-extrabold text-primary">
                      {{ item.badge }}
                    </div>
                  </div>
                  <span class="truncate w-full text-[9px] text-muted-foreground">{{ item.label }}</span>
                </div>
              </div>

              <!-- Botão Seguir dentro do Mockup -->
              <a
                href="https://www.instagram.com/treinopesadoa/"
                target="_blank"
                rel="noopener noreferrer"
                class="mb-3 block w-full rounded-md bg-primary py-1.5 text-center text-[11px] font-bold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Abrir Perfil no Instagram
              </a>

              <!-- Abas do Feed (Grade / Reels) -->
              <div class="grid grid-cols-2 border-t border-border/60 mb-1">
                <div class="flex justify-center border-b-2 border-primary py-1.5 text-primary">
                  <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
                  </svg>
                </div>
                <div class="flex justify-center py-1.5 text-muted-foreground/60">
                  <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
                  </svg>
                </div>
              </div>

              <!-- Grade 1x3 (3 Quadros Únicos: 1 Foto + 2 Cards HTML) -->
              <div class="grid grid-cols-3 gap-1 overflow-hidden rounded-b-xl">
                <!-- Quadro 1: Foto Real da Academia + Selo Reels -->
                <a
                  href="https://www.instagram.com/treinopesadoa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group relative aspect-[4/5] overflow-hidden bg-surface"
                >
                  <img
                    src="/assets/img/fotoacademia1.webp"
                    alt="Estrutura Treino Pesado Academia"
                    loading="lazy"
                    decoding="async"
                    class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>
                  <span class="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded bg-black/60 text-white backdrop-blur-xs">
                    <svg class="h-2.5 w-2.5 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  <span class="absolute bottom-1.5 left-1.5 text-[9px] font-display font-bold uppercase tracking-wide text-white">
                    Estrutura
                  </span>
                </a>

                <!-- Quadro 2: Card HTML Gráfico (Planos) -->
                <a
                  href="https://www.instagram.com/treinopesadoa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden border border-primary/25 bg-gradient-to-b from-neutral-900 via-surface to-black p-2 transition-colors hover:border-primary"
                >
                  <span class="self-start rounded bg-primary/20 px-1 py-0.5 font-display text-[7px] font-extrabold uppercase text-primary">
                    Planos
                  </span>
                  <div class="my-auto text-center">
                    <p class="font-display text-[9px] font-bold uppercase text-white/80 leading-none">Mensal</p>
                    <p class="font-display text-sm font-black text-primary leading-tight">R$ 80</p>
                    <p class="text-[7px] text-muted-foreground leading-tight">Sem matrícula</p>
                  </div>
                  <span class="text-center font-display text-[7px] font-bold uppercase tracking-wider text-white/70 group-hover:text-primary">
                    Seg–Sex • 06h–21h
                  </span>
                </a>

                <!-- Quadro 3: Card HTML Gráfico (Identidade Oficial / Reels) -->
                <a
                  href="https://www.instagram.com/treinopesadoa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group relative flex aspect-[4/5] flex-col items-center justify-between overflow-hidden border border-border/80 bg-black p-2 text-center transition-colors hover:border-primary"
                >
                  <span class="self-end flex h-4 w-4 items-center justify-center rounded bg-white/10 text-white">
                    <svg class="h-2.5 w-2.5 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  <img
                    src="/assets/img/logo-treino-pesado-icon.png"
                    alt=""
                    aria-hidden="true"
                    class="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_0_8px_rgba(0,230,91,0.35)]"
                  />
                  <span class="font-display text-[8px] font-black uppercase leading-tight text-primary">
                    Sem Desculpas
                  </span>
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const highlights = [
  { label: 'Destaques', badge: '★' },
  { label: 'Planos', badge: 'R$80' },
  { label: 'Team treino', badge: 'TP' },
  { label: 'Alunos', badge: '💪' }
]
</script>