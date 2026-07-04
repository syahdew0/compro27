<template>
  <div class="section-container">
    <div class="section-head">
      <span class="section-kicker">Pusat Bantuan</span>
      <h2 class="section-title">Bagaimana Kami Bisa Membantu?</h2>
      <p class="section-subtitle">Temukan jawaban atas pertanyaan umum, atau hubungi tim kami secara langsung.</p>
    </div>

    <!-- Search -->
    <div class="mx-auto mb-12 max-w-xl">
      <div class="relative">
        <i class="fas fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
        <input
          v-model="query"
          type="text"
          placeholder="Cari topik bantuan..."
          class="w-full rounded-full border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-800 shadow-soft focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15"
        />
      </div>
    </div>

    <!-- Topic cards -->
    <div class="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
      <div v-for="topic in topics" :key="topic.title" class="card p-7 text-center">
        <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-violet-600 text-white shadow-glow">
          <i :class="topic.icon" class="text-xl"></i>
        </div>
        <h3 class="mt-5 text-lg font-bold text-slate-900">{{ topic.title }}</h3>
        <p class="mt-2 text-sm text-slate-600">{{ topic.description }}</p>
      </div>
    </div>

    <!-- FAQ accordion -->
    <div class="mx-auto max-w-3xl">
      <h3 class="mb-6 text-center text-2xl font-extrabold text-slate-900" style="font-family:'Outfit',sans-serif;">
        Pertanyaan Umum
      </h3>
      <div class="space-y-4">
        <div v-for="(faq, index) in filteredFaqs" :key="index" class="faq-item overflow-hidden">
          <button @click="toggle(index)" class="flex w-full items-center justify-between gap-4 p-5 text-left">
            <span class="pr-4 font-semibold text-slate-900">{{ faq.q }}</span>
            <i :class="['fas text-xs text-brand-600 transition-transform', open === index ? 'fa-chevron-up' : 'fa-chevron-down']"></i>
          </button>
          <div v-show="open === index" class="px-5 pb-5 text-sm text-slate-600">{{ faq.a }}</div>
        </div>
        <p v-if="!filteredFaqs.length" class="py-8 text-center text-slate-500">
          Tidak ada hasil untuk "{{ query }}".
        </p>
      </div>
    </div>

    <div class="mt-14 text-center">
      <p class="text-slate-600">Tidak menemukan jawaban?</p>
      <router-link to="/contact" class="btn-primary mt-4">
        Hubungi Tim Kami <i class="fas fa-arrow-right text-xs"></i>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const query = ref('');
const open = ref(0);
const toggle = (i) => { open.value = open.value === i ? null : i; };

const topics = [
  { icon: 'fas fa-rocket', title: 'Memulai', description: 'Panduan langkah awal bekerja sama dengan kami.' },
  { icon: 'fas fa-gear', title: 'Layanan', description: 'Detail cakupan dan proses setiap layanan.' },
  { icon: 'fas fa-credit-card', title: 'Pembayaran', description: 'Informasi seputar penawaran dan penagihan.' },
];

const faqs = [
  { q: 'Bagaimana cara memulai kerja sama?', a: 'Hubungi kami melalui form kontak. Tim kami akan menjadwalkan sesi konsultasi awal untuk memahami kebutuhan Anda.' },
  { q: 'Apakah layanan bisa disesuaikan?', a: 'Ya, setiap engagement bersifat fleksibel dan disesuaikan dengan target serta kapasitas tim Anda.' },
  { q: 'Berapa lama proses implementasi?', a: 'Umumnya fase awal analisis hingga rencana aksi memakan waktu 2-6 minggu tergantung ruang lingkup.' },
  { q: 'Apakah ada dukungan setelah proyek selesai?', a: 'Ada. Kami menyediakan pendampingan pasca implementasi untuk monitoring dan optimasi lanjutan.' },
  { q: 'Bagaimana skema pembayaran?', a: 'Skema pembayaran fleksibel dan disepakati di awal berdasarkan ruang lingkup proyek.' },
];

const filteredFaqs = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return faqs;
  return faqs.filter(f => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
});
</script>

<style scoped>
.faq-item {
  border: 1px solid rgba(226, 232, 240, 0.9);
  border-radius: 1.25rem;
  background: #ffffff;
  transition: all 0.25s ease;
}
.faq-item:hover { border-color: rgba(163, 205, 120, 0.8); }
</style>
