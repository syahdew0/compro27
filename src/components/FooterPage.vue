<template>
  <footer class="footer-shell mt-10">
    <div class="diag-stripes h-3 w-full text-brand-400/40"></div>
    <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:px-8 lg:px-10">
      <div class="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
        <!-- Brand -->
        <div class="lg:col-span-1">
          <div class="flex items-center gap-3">
            <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-violet-600 text-white">
              <i class="fas fa-layer-group"></i>
            </span>
            <span class="text-lg font-extrabold" style="font-family: 'Outfit', sans-serif;">{{ brand }}</span>
          </div>
          <p class="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            Mitra strategis untuk pertumbuhan bisnis Anda — solusi terintegrasi dari strategi hingga eksekusi.
          </p>
          <div class="mt-5 flex gap-3">
            <a
              v-for="s in socials"
              :key="s.icon"
              :href="s.link"
              class="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-brand-400 hover:text-white"
              :aria-label="s.label"
            >
              <i :class="s.icon"></i>
            </a>
          </div>
        </div>

        <!-- Link columns -->
        <div v-for="col in columns" :key="col.title">
          <h4 class="text-sm font-bold uppercase tracking-wider text-white">{{ col.title }}</h4>
          <ul class="mt-4 space-y-2.5">
            <li v-for="link in col.links" :key="link.label">
              <router-link
                :to="link.to"
                class="text-sm text-slate-400 transition-colors hover:text-brand-300"
              >
                {{ link.label }}
              </router-link>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-slate-500 md:flex-row">
        <p>&copy; {{ year }} {{ brand }}. Seluruh hak cipta dilindungi.</p>
        <div class="flex gap-6">
          <router-link to="/help" class="hover:text-brand-300">Kebijakan Privasi</router-link>
          <router-link to="/help" class="hover:text-brand-300">Syarat &amp; Ketentuan</router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const brand = 'Compro27';
const year = 2026;

const socials = [
  { icon: 'fab fa-facebook-f', link: '#', label: 'Facebook' },
  { icon: 'fab fa-instagram', link: '#', label: 'Instagram' },
  { icon: 'fab fa-linkedin-in', link: '#', label: 'LinkedIn' },
  { icon: 'fab fa-x-twitter', link: '#', label: 'X' },
];

const columns = [
  {
    title: 'Perusahaan',
    links: [
      { label: 'Beranda', to: '/' },
      { label: 'Solusi', to: '/listing' },
      { label: 'Blog', to: '/blog' },
    ],
  },
  {
    title: 'Layanan',
    links: [
      { label: 'Konsultasi', to: '/contact' },
      { label: 'Portofolio', to: '/listing' },
      { label: 'Bantuan', to: '/help' },
    ],
  },
  {
    title: 'Kontak',
    links: [
      { label: 'Hubungi Kami', to: '/contact' },
      { label: 'Pusat Bantuan', to: '/help' },
    ],
  },
];
</script>

<style scoped>
.footer-shell {
  background:
    radial-gradient(800px 400px at 85% 0%, rgba(52, 80, 30, 0.3), transparent 60%),
    linear-gradient(180deg, #1f3314 0%, #0f1a08 100%);
  color: #e2e8f0;
}
</style>
