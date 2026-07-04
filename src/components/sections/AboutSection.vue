<template>
  <section id="about" class="section-container">
    <div class="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
      <!-- Visual -->
      <div class="relative order-2 lg:order-1">
        <div class="relative">
          <div class="absolute -left-4 -top-4 h-20 w-20 rounded-2xl bg-brand-100"></div>
          <div class="diag-stripes absolute -bottom-4 -right-4 h-24 w-24 text-brand-400/40"></div>

          <div class="about-image-wrap leaf-frame relative">
            <img
              :src="sectionState.image"
              :alt="sectionState.title"
              class="h-[380px] w-full object-cover md:h-[480px]"
            />
            <div class="absolute inset-0 bg-gradient-to-tr from-brand-900/45 via-transparent to-transparent"></div>
            <span class="absolute right-6 top-6 text-5xl text-white/80"><i class="fas fa-quote-right"></i></span>
          </div>

          <!-- Core value leaf card -->
          <div class="about-badge-card leaf-tr absolute -bottom-6 left-6 right-6 p-5 md:right-auto md:w-72">
            <p class="brand-label !text-[10px]">Core Value</p>
            <p class="mt-1 text-base font-bold text-slate-900">Integrity · Innovation · Impact</p>
          </div>
        </div>

        <!-- Stats -->
        <div class="mt-24 grid grid-cols-3 gap-3">
          <div
            v-for="(attr, index) in sectionState.attributes.slice(0, 3)"
            :key="'stat-' + index"
            class="about-stat leaf-bl px-2 py-4 text-center"
          >
            <p class="text-xl font-extrabold text-brand-700 md:text-2xl" style="font-family:'Outfit',sans-serif;">{{ attr.value }}</p>
            <p class="mt-1 text-[11px] text-slate-500">{{ attr.label }}</p>
          </div>
        </div>
      </div>

      <!-- Copy -->
      <div class="order-1 lg:order-2">
        <span class="brand-label">{{ sectionState.badge }}</span>
        <h2 class="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl md:text-5xl" style="font-family:'Outfit',sans-serif;letter-spacing:-0.02em;">
          {{ sectionState.title }}
        </h2>
        <p class="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
          {{ sectionState.content }}
        </p>

        <div class="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div
            v-for="(attr, index) in sectionState.attributes"
            :key="index"
            class="about-feature-card leaf-br p-4"
          >
            <div class="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              <i class="fas fa-circle-check"></i>
            </div>
            <h4 class="font-bold text-slate-900">{{ attr.title }}</h4>
            <p class="mt-1 text-sm text-slate-500">{{ attr.content }}</p>
          </div>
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
const props = defineProps({
  pageData: {
    type: Object,
    default: () => ({}),
  },
});

const baseSection = {
  badge: 'Profil Perusahaan',
  title: 'Mitra Strategis untuk Pertumbuhan Bisnis',
  content: 'Kami adalah perusahaan profesional yang berfokus pada solusi bisnis end-to-end. Dengan pendekatan berbasis data dan eksekusi yang disiplin, kami membantu organisasi meningkatkan efisiensi, mempercepat inovasi, dan mencapai target pertumbuhan.',
  image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1800&q=80',
  attributes: [
    { value: '10+', label: 'Tahun Pengalaman', title: 'Integritas', content: 'Komitmen pada standar kerja yang etis' },
    { value: '150+', label: 'Klien Korporat', title: 'Inovasi', content: 'Strategi adaptif untuk tantangan modern' },
    { value: '98%', label: 'Kepuasan Klien', title: 'Kolaboratif', content: 'Bekerja sebagai perpanjangan tim Anda' },
    { title: 'Berorientasi Hasil', content: 'Fokus pada dampak bisnis yang nyata' },
  ],
};

const sectionState = ref({ ...baseSection });

const getCachedHomeData = () => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(HOME_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn('Failed to read cached home data', error);
    return null;
  }
};

const parse = (data) => {
  if (!data) return null;
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch (err) {
      return null;
    }
  }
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
  const source =
    (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) ||
    cached ||
    {};

  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');

  const badgeObj = getItemByTag('about_badge34', source)[0] || {};
  const mainObj = getItemByTag('about_main34', source)[0] || {};
  const atributObjs = getItemByTag('about_atribut34', source);

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    content: getField(mainObj, 'content', 'subtitle') || baseSection.content,
    image: getField(mainObj, 'image', 'url') || baseSection.image,
    attributes: atributObjs.length > 0
      ? atributObjs.map(attr => ({
          title: getField(attr, 'title', 'name'),
          content: getField(attr, 'content', 'description'),
        }))
      : baseSection.attributes,
  };
};

watch(
  () => props.pageData,
  () => applyContentFromProps(),
  { deep: true, immediate: true }
);

onMounted(() => {
  applyContentFromProps();
});
</script>

<style scoped>
.about-image-wrap {
  border: 1px solid rgba(198, 224, 168, 0.9);
  box-shadow: 0 40px 80px -50px rgba(79, 125, 43, 0.5);
}
.about-badge-card {
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(198, 224, 168, 0.9);
  backdrop-filter: blur(8px);
  box-shadow: 0 24px 50px -34px rgba(15, 23, 42, 0.5);
}
.about-stat {
  background: rgba(242, 247, 236, 0.9);
  border: 1px solid rgba(198, 224, 168, 0.9);
}
.about-feature-card {
  background: #ffffff;
  border: 1px solid rgba(226, 232, 240, 0.9);
  transition: all 0.25s ease;
}
.about-feature-card:hover {
  border-color: rgba(163, 205, 120, 0.9);
  transform: translateY(-3px);
  box-shadow: 0 24px 46px -34px rgba(79, 125, 43, 0.45);
}
</style>
