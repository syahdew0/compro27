<template>
  <section class="section-container">
    <div class="section-head">
      <span class="brand-label mx-auto">{{ sectionState.badge }}</span>
      <h2 class="section-title">{{ sectionState.title }}</h2>
      <p class="section-subtitle">{{ sectionState.subtitle }}</p>
    </div>

    <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
      <article
        v-for="testimonial in testimonials"
        :key="testimonial.id || testimonial.name"
        class="testimonial-card leaf-br relative p-8"
      >
        <div class="mb-5 flex items-center justify-between">
          <i class="fas fa-quote-left text-3xl text-brand-200"></i>
          <div class="flex text-accent-400">
            <i v-for="star in 5" :key="star" class="fas fa-star text-sm"></i>
          </div>
        </div>
        <p class="mb-6 text-slate-600">{{ testimonial.content }}</p>
        <div class="flex items-center gap-4 border-t border-slate-100 pt-5">
          <div class="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-brand-600 to-violet-600 text-xs font-bold text-white ring-4 ring-brand-100">
            <img v-if="testimonial.avatar" :src="testimonial.avatar" :alt="testimonial.name" class="h-full w-full object-cover" />
            <span v-else>{{ getInitials(testimonial.name) }}</span>
          </div>
          <div>
            <h4 class="font-bold text-slate-900">{{ testimonial.name }}</h4>
            <p class="text-sm text-slate-500">{{ testimonial.role }}</p>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';

/* global defineProps */
const props = defineProps({ pageData: { type: Object, default: () => ({}) } });

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

const baseSection = {
  badge: 'Testimoni',
  title: 'Apa Kata Mereka?',
  subtitle: 'Kepuasan klien adalah prioritas utama kami. Berikut pengalaman mereka bersama kami.',
};

const sectionState = ref({ ...baseSection });
const testimonials = ref([]);
const isLoading = ref(true);

const fallbackTestimonials = [
  { id: 1, name: 'Budi Santoso', role: 'Direktur Operasional', avatar: null, content: '"Pendekatan tim sangat terstruktur. Dalam beberapa bulan, proses internal kami jadi lebih efisien dan terukur."' },
  { id: 2, name: 'Siti Nurhaliza', role: 'Head of Business Development', avatar: null, content: '"Kami terbantu dalam menyusun strategi ekspansi yang realistis. Insight-nya tajam dan mudah dieksekusi."' },
  { id: 3, name: 'Ahmad Wijaya', role: 'CEO Startup Teknologi', avatar: null, content: '"Kolaborasinya cepat, komunikatif, dan fokus ke hasil. Dampaknya langsung terasa pada performa tim kami."' },
];

const getInitials = (name) => {
  if (!name) return '?';
  const parts = String(name).trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return String(name).slice(0, 2).toUpperCase();
};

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

const stripHtml = (html) => {
  if (!html) return '';
  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') return String(html);
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || '';
};

const formatContent = (content) => {
  const text = stripHtml(content).trim();
  return text ? `"${text}"` : '""';
};

const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source = (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) || cached || {};
  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');
  const badgeObj = getItemByTag('testimoni_badge34', source)[0] || {};
  const titleObj = getItemByTag('testimoni_title34', source)[0] || {};
  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(titleObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(titleObj, 'content', 'subtitle') || baseSection.subtitle,
  };
};

const fetchTestimonials = async () => {
  isLoading.value = true;
  try {
    const response = await axios.get(API_ENDPOINTS.testimonials);
    const data = response?.data?.data || response?.data || [];
    testimonials.value = (Array.isArray(data) ? data : []).map(item => ({
      id: item.id,
      name: item.author_name || item.title || 'Anonim',
      role: item.author_position || item.excerpt || '',
      avatar: item.thumbnail_url || null,
      content: formatContent(item.content || ''),
    }));
    if (!testimonials.value.length) { testimonials.value = fallbackTestimonials; }
  } catch (error) {
    console.warn('Failed to fetch testimonials, using defaults', error);
    testimonials.value = fallbackTestimonials;
  } finally { isLoading.value = false; }
};

watch(() => props.pageData, () => applyContentFromProps(), { deep: true, immediate: true });
onMounted(() => { applyContentFromProps(); fetchTestimonials(); });
</script>

<style scoped>
.testimonial-card {
  border: 1px solid rgba(226, 232, 240, 0.9);
  background: linear-gradient(160deg, #ffffff 0%, rgba(242, 247, 236, 0.5) 100%);
  transition: all 0.3s ease;
}
.testimonial-card:hover {
  border-color: rgba(163, 205, 120, 0.9);
  transform: translateY(-5px);
  box-shadow: 0 30px 56px -34px rgba(79, 125, 43, 0.45);
}
</style>
