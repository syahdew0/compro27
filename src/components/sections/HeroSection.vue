<template>
  <section class="hero-shell relative overflow-hidden">
    <div class="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pb-24 lg:pt-20">
      <!-- Copy -->
      <div class="order-2 text-center lg:order-1 lg:text-left">
        <span class="brand-label">{{ sectionState.badge }}</span>

        <h1 class="hero-title mt-6 text-4xl leading-[1.04] text-slate-900 sm:text-5xl md:text-6xl">
          {{ sectionState.title }}
          <span class="text-gradient block">{{ sectionState.highlight }}</span>
        </h1>

        <p class="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg lg:mx-0">
          {{ sectionState.subtitle }}
        </p>

        <div class="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
          <router-link :to="sectionState.primaryButton.link" class="btn-primary">
            {{ sectionState.primaryButton.text }}
            <i class="fas fa-arrow-right text-xs"></i>
          </router-link>
          <router-link :to="sectionState.secondaryButton.link" class="btn-secondary">
            {{ sectionState.secondaryButton.text }}
          </router-link>
        </div>

        <div class="mt-8 inline-flex items-center gap-3 rounded-full border border-brand-100 bg-white/70 px-4 py-2.5 backdrop-blur">
          <span class="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-brand-800 text-white">
            <i class="fas fa-shield-halved text-xs"></i>
          </span>
          <p class="text-xs font-semibold text-slate-700 sm:text-sm">{{ securityLabel }}</p>
        </div>

        <!-- Stat leaf cards -->
        <div class="mt-10 grid grid-cols-3 gap-3">
          <div
            v-for="(attr, index) in sectionState.attributes"
            :key="index"
            class="hero-stat leaf-br px-3 py-4 text-center"
          >
            <p class="text-2xl font-extrabold text-brand-700 md:text-3xl" style="font-family:'Outfit',sans-serif;">{{ attr.value }}</p>
            <p class="mt-1 text-[11px] font-medium text-slate-500">{{ attr.label }}</p>
          </div>
        </div>
      </div>

      <!-- Visual -->
      <div class="relative order-1 lg:order-2">
        <!-- diagonal stripe accent -->
        <div class="diag-stripes absolute -left-4 top-8 hidden h-24 w-24 text-brand-400/50 lg:block"></div>
        <div class="absolute -right-3 -top-3 h-20 w-20 rounded-2xl bg-brand-100 lg:h-28 lg:w-28"></div>

        <div class="hero-visual leaf-frame relative">
          <!-- green corner tab -->
          <div class="absolute left-0 top-0 z-10 rounded-br-2xl bg-brand-600 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white">
            {{ sectionState.badge }}
          </div>
          <img :src="sectionState.image" :alt="sectionState.imageTitle" class="h-[380px] w-full object-cover md:h-[480px]" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent"></div>
          <div class="absolute bottom-5 left-5 right-5 leaf-tl bg-white/95 px-5 py-4 backdrop-blur">
            <p class="brand-label !text-[10px]">Highlight</p>
            <p class="mt-1 text-base font-bold text-slate-900">{{ sectionState.imageTitle }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- bottom diagonal stripe band -->
    <div class="diag-stripes h-6 w-full text-brand-500/25"></div>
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
  badge: 'Company Profile',
  title: 'Mendorong Pertumbuhan',
  highlight: 'Bisnis Profesional',
  subtitle: 'Kami membantu perusahaan membangun strategi, mengeksekusi proyek, dan mencapai hasil yang terukur.',
  primaryButton: { text: 'Lihat Layanan', link: '/#services' },
  secondaryButton: { text: 'Hubungi Tim Kami', link: '/contact' },
  image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1800&q=80',
  imageTitle: 'Kolaborasi Tim Profesional',
  attributes: [
    { value: '10+', label: 'Tahun Pengalaman' },
    { value: '150+', label: 'Klien Korporat' },
    { value: '98%', label: 'Kepuasan Klien' },
  ],
};

const sectionState = ref({ ...baseSection });
const securityLabel = 'Keamanan Data Terjamin';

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

  const badgeObj = getItemByTag('home_badge34', source)[0] || {};
  const mainObj = getItemByTag('home_main34', source)[0] || {};
  const primaryBtnObj = getItemByTag('home_buttonDaftar34', source)[0] || {};
  const secondaryBtnObj = getItemByTag('home_buttonKonsul34', source)[0] || {};
  const imageTitleObj = getItemByTag('home_image_title34', source)[0] || {};
  const atributObjs = getItemByTag('home_atribut34', source);

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    highlight: getField(mainObj, 'highlight', 'subtitle') || baseSection.highlight,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    primaryButton: {
      text: getField(primaryBtnObj, 'title', 'text') || baseSection.primaryButton.text,
      link: getField(primaryBtnObj, 'link', 'url') || baseSection.primaryButton.link,
    },
    secondaryButton: {
      text: getField(secondaryBtnObj, 'title', 'text') || baseSection.secondaryButton.text,
      link: getField(secondaryBtnObj, 'link', 'url') || baseSection.secondaryButton.link,
    },
    image: getField(imageTitleObj, 'image', 'url') || baseSection.image,
    imageTitle: getField(imageTitleObj, 'title', 'text') || baseSection.imageTitle,
    attributes: atributObjs.length > 0
      ? atributObjs.map(attr => ({
          value: getField(attr, 'title', 'value'),
          label: getField(attr, 'content', 'label'),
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
.hero-shell {
  background:
    radial-gradient(900px 500px at 88% -10%, rgba(102, 155, 57, 0.14), transparent 60%),
    radial-gradient(700px 420px at 6% 10%, rgba(130, 183, 82, 0.12), transparent 55%);
}

.hero-title {
  font-family: 'Outfit', 'Manrope', sans-serif;
  letter-spacing: -0.03em;
  font-weight: 800;
}

.hero-visual {
  border: 1px solid rgba(198, 224, 168, 0.9);
  box-shadow: 0 40px 80px -45px rgba(79, 125, 43, 0.55);
}

.hero-stat {
  background: rgba(242, 247, 236, 0.9);
  border: 1px solid rgba(198, 224, 168, 0.9);
  box-shadow: 0 16px 40px -32px rgba(79, 125, 43, 0.5);
}
</style>
