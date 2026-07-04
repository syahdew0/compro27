<template>
  <section id="services" class="section-container">
    <!-- Header: brochure-style left label + right subtitle -->
    <div class="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div class="max-w-xl">
        <span class="brand-label">{{ sectionState.badge }}</span>
        <h2 class="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl md:text-5xl" style="font-family:'Outfit',sans-serif;letter-spacing:-0.02em;">
          {{ sectionState.title }}
        </h2>
      </div>
      <p class="max-w-sm text-slate-600 md:text-right">{{ sectionState.subtitle }}</p>
    </div>

    <div class="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
      <!-- Left: leaf-framed image with green tab -->
      <div class="relative">
        <div class="diag-stripes absolute -bottom-4 -left-4 h-24 w-24 text-brand-400/40"></div>
        <div class="service-visual leaf-frame-tr relative">
          <div class="absolute right-0 top-0 z-10 rounded-bl-2xl bg-brand-600 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white">
            Our Service
          </div>
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80"
            alt="Layanan"
            class="h-[360px] w-full object-cover md:h-[460px]"
          />
        </div>
      </div>

      <!-- Right: numbered quadrant cards + center node -->
      <div class="relative">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <article
            v-for="(service, index) in featuredServices"
            :key="index"
            class="service-card p-6"
            :class="leafClass(index)"
          >
            <div class="mb-4 flex items-center justify-between">
              <span class="num-badge">{{ String(index + 1).padStart(2, '0') }}</span>
              <i :class="service.icon || 'fas fa-cube'" class="text-xl text-brand-500"></i>
            </div>
            <h3 class="mb-1.5 text-lg font-bold text-slate-900">{{ service.title }}</h3>
            <p class="text-sm leading-relaxed text-slate-600">{{ service.content }}</p>
          </article>
        </div>

        <!-- center connector node (only meaningful for a 2x2 grid) -->
        <div
          v-if="featuredServices.length === 4"
          class="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-glow sm:flex"
        >
          <i class="fas fa-plus"></i>
        </div>
      </div>
    </div>

    <!-- Overflow services (when CMS provides more than 4) -->
    <div v-if="extraServices.length" class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="(service, index) in extraServices"
        :key="'extra-' + index"
        class="service-card leaf-br p-6"
      >
        <div class="mb-4 flex items-center justify-between">
          <span class="num-badge">{{ String(index + 5).padStart(2, '0') }}</span>
          <i :class="service.icon || 'fas fa-cube'" class="text-xl text-brand-500"></i>
        </div>
        <h3 class="mb-1.5 text-lg font-bold text-slate-900">{{ service.title }}</h3>
        <p class="text-sm leading-relaxed text-slate-600">{{ service.content }}</p>
      </article>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

/* global defineProps */
const props = defineProps({ pageData: { type: Object, default: () => ({}) } });

const baseSection = {
  badge: 'Layanan Kami',
  title: 'Solusi Bisnis Terintegrasi',
  subtitle: 'Layanan kami dirancang untuk membantu perusahaan bertumbuh lebih cepat dan berkelanjutan',
  items: [
    { icon: 'fas fa-lightbulb', title: 'Konsultasi Strategi', content: 'Menyusun arah bisnis berbasis data, tren pasar, dan prioritas organisasi' },
    { icon: 'fas fa-handshake', title: 'Pendampingan Eksekusi', content: 'Membantu implementasi inisiatif agar berjalan efektif, terukur, dan tepat waktu' },
    { icon: 'fas fa-diagram-project', title: 'Manajemen Proyek', content: 'Perencanaan, koordinasi, dan monitoring proyek lintas tim secara terstruktur' },
    { icon: 'fas fa-chart-line', title: 'Analisis Kinerja', content: 'Mengukur performa bisnis dengan dashboard KPI dan insight yang actionable' },
    { icon: 'fas fa-users-gear', title: 'Pelatihan Tim', content: 'Program pelatihan praktis untuk meningkatkan kapabilitas tim internal' },
    { icon: 'fas fa-headset', title: 'Dukungan Berkelanjutan', content: 'Tim kami siap mendampingi evaluasi dan optimasi setelah implementasi' },
  ],
};

const sectionState = ref({ ...baseSection });

const featuredServices = computed(() => sectionState.value.items.slice(0, 4));
const extraServices = computed(() => sectionState.value.items.slice(4));

// Give the 2x2 grid the brochure's inward-pointing sharp corners.
const leafClass = (index) => ['leaf-br', 'leaf-bl', 'leaf-tr', 'leaf-tl'][index] || 'leaf-br';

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
  const badgeObj = getItemByTag('service_badge34', source)[0] || {};
  const mainObj = getItemByTag('service_main34', source)[0] || {};
  const itemObjs = getItemByTag('service_item34', source);
  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    items: itemObjs.length > 0
      ? itemObjs.map(item => ({ icon: getField(item, 'icon', 'iconClass'), title: getField(item, 'title', 'name'), content: getField(item, 'content', 'description') }))
      : baseSection.items,
  };
};

watch(() => props.pageData, () => applyContentFromProps(), { deep: true, immediate: true });
onMounted(() => { applyContentFromProps(); });
</script>

<style scoped>
.service-visual {
  border: 1px solid rgba(198, 224, 168, 0.9);
  box-shadow: 0 40px 80px -48px rgba(79, 125, 43, 0.5);
}
.service-card {
  border: 1px solid rgba(226, 232, 240, 0.9);
  background: linear-gradient(160deg, #ffffff 0%, rgba(242, 247, 236, 0.6) 100%);
  transition: all 0.3s ease;
}
.service-card:hover {
  border-color: rgba(163, 205, 120, 0.9);
  transform: translateY(-4px);
  box-shadow: 0 30px 56px -34px rgba(79, 125, 43, 0.5);
}
</style>
