<template>
  <section class="section-container">
    <div class="grid grid-cols-1 gap-12 lg:grid-cols-[0.88fr_1.12fr]">
      <div class="lg:sticky lg:top-28 lg:h-fit">
        <span class="brand-label">{{ sectionState.badge }}</span>
        <h2 class="mt-5 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl md:text-5xl" style="font-family:'Outfit',sans-serif;letter-spacing:-0.02em;">
          {{ sectionState.title }}
        </h2>
        <p class="mt-4 max-w-md text-slate-600">
          Temukan jawaban cepat untuk pertanyaan paling umum sebelum memulai kerja sama.
        </p>
        <div class="mt-8 hidden rounded-2xl border border-brand-100 bg-brand-50/60 p-6 lg:block">
          <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-violet-600 text-white">
            <i class="fas fa-headset"></i>
          </div>
          <p class="mt-4 font-bold text-slate-900">Masih ada pertanyaan?</p>
          <p class="mt-1 text-sm text-slate-600">Tim kami siap membantu kapan saja.</p>
          <router-link to="/contact" class="btn-primary mt-4 !px-5 !py-2.5">Hubungi Kami</router-link>
        </div>
      </div>

      <div class="space-y-4">
        <div v-for="(faq, index) in sectionState.items" :key="index" class="faq-item leaf-br overflow-hidden">
          <button @click="toggleFaq(index)" class="faq-item-trigger flex w-full items-center justify-between gap-4 p-5 text-left">
            <div class="flex items-center gap-4">
              <span class="num-badge !h-10 !w-10 !text-sm">{{ String(index + 1).padStart(2, '0') }}</span>
              <h3 class="pr-2 text-lg font-semibold text-slate-900">{{ faq.question }}</h3>
            </div>
            <span class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border" :class="openFaq === index ? 'faq-icon-open' : 'faq-icon-closed'">
              <i :class="['fas text-xs transition-transform duration-300', openFaq === index ? 'fa-chevron-up' : 'fa-chevron-down']"></i>
            </span>
          </button>
          <div v-show="openFaq === index" class="px-6 pb-6 text-slate-600">{{ faq.answer }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

/* global defineProps */
const props = defineProps({ pageData: { type: Object, default: () => ({}) } });

const baseSection = {
  badge: 'FAQ',
  title: 'Pertanyaan yang Sering Diajukan',
  items: [
    { question: 'Layanan apa yang paling cocok untuk perusahaan saya?', answer: 'Tim kami akan melakukan asesmen singkat untuk memahami kebutuhan Anda, lalu merekomendasikan paket layanan yang paling relevan.' },
    { question: 'Apakah bisa menyesuaikan layanan dengan kebutuhan internal?', answer: 'Ya. Setiap engagement bersifat fleksibel dan dapat disesuaikan dengan target, proses, dan kapasitas tim internal Anda.' },
    { question: 'Berapa lama proses implementasi berjalan?', answer: 'Durasi bergantung pada ruang lingkup proyek. Secara umum, fase awal analisis hingga rencana aksi memakan waktu 2-6 minggu.' },
    { question: 'Apakah ada pendampingan setelah proyek selesai?', answer: 'Ada. Kami menyediakan support pasca implementasi untuk monitoring, evaluasi, dan optimasi lanjutan.' },
    { question: 'Bagaimana cara memulai kerja sama?', answer: 'Anda bisa menghubungi kami melalui form kontak. Tim kami akan mengatur sesi konsultasi awal untuk menyusun langkah berikutnya.' },
  ],
};

const sectionState = ref({ ...baseSection });
const openFaq = ref(0);
const toggleFaq = (index) => { openFaq.value = openFaq.value === index ? null : index; };

const getCachedHomeData = () => {
  if (typeof window === 'undefined') return null;
  try { const raw = localStorage.getItem(HOME_STORAGE_KEY); return raw ? JSON.parse(raw) : null; }
  catch (error) { console.warn('Failed to read cached home data', error); return null; }
};

const parse = (data) => {
  if (!data) return null;
  if (typeof data === 'string') { try { return JSON.parse(data); } catch (err) { return null; } }
  return data;
};

const getItemByTag = (tag, allData) => {
  const section = allData?.[tag];
  if (!section) return [];
  const parseItem = (item) => parse(item) || {};
  return Array.isArray(section) ? section.map(parseItem) : [parseItem(section)];
};

const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source = (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) || cached || {};
  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');
  const titleObj = getItemByTag('faq_title34', source)[0] || {};
  const itemObjs = getItemByTag('faq_item34', source);
  sectionState.value = {
    badge: getField(titleObj, 'title', 'badge') || baseSection.badge,
    title: getField(titleObj, 'content', 'heading') || baseSection.title,
    items: itemObjs.length > 0
      ? itemObjs.map(item => ({ question: getField(item, 'title', 'question'), answer: getField(item, 'content', 'answer') }))
      : baseSection.items,
  };
};

watch(() => props.pageData, () => applyContentFromProps(), { deep: true, immediate: true });
onMounted(() => { applyContentFromProps(); });
</script>

<style scoped>
.faq-item {
  border: 1px solid rgba(226, 232, 240, 0.9);
  background: #ffffff;
  transition: all 0.25s ease;
}
.faq-item:hover { border-color: rgba(163, 205, 120, 0.8); }
.faq-item-trigger:hover { background: rgba(242, 247, 236, 0.5); }
.faq-icon-open {
  border-color: rgba(79, 125, 43, 0.85);
  background: linear-gradient(135deg, #4f7d2b, #34501e);
  color: #fff;
}
.faq-icon-closed { border-color: rgba(148, 163, 184, 0.45); color: rgb(100, 116, 139); }
</style>
