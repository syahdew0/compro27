<template>
  <section class="section-container">
    <!-- Header: brochure-style left label + subtitle -->
    <div class="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div class="max-w-xl">
        <span class="brand-label">{{ sectionState.badge }}</span>
        <h2 class="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl md:text-5xl" style="font-family:'Outfit',sans-serif;letter-spacing:-0.02em;">
          {{ sectionState.title }}
        </h2>
      </div>
      <p class="max-w-sm text-slate-600 md:text-right">{{ sectionState.subtitle }}</p>
    </div>

    <div class="mb-10 flex flex-wrap gap-3">
      <button
        v-for="category in categories"
        :key="category.id"
        @click="selectedCategory = category.id"
        :class="[
          'category-pill border px-5 py-2.5 text-sm font-semibold transition-all md:text-base',
          selectedCategory === category.id
            ? 'category-pill-active'
            : 'category-pill-idle'
        ]"
      >
        {{ category.name }}
      </button>
    </div>

    <div class="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="(listing, index) in filteredListings.slice(0, 6)"
        :key="listing.post_id"
        class="group work-card cursor-pointer overflow-hidden"
        @click="$router.push(`/listing/${listing.post_id}`)"
      >
        <div class="relative h-56 overflow-hidden leaf-frame-tr">
          <img
            :src="listing.post?.thumbnail_url || 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80'"
            :alt="listing.post?.title"
            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
          <span class="absolute left-0 top-0 num-badge !h-10 !w-10 !text-sm">{{ String(index + 1).padStart(2, '0') }}</span>
          <div class="absolute bottom-4 right-4 rounded-full bg-brand-600 px-3 py-1 text-sm font-bold text-white shadow-md">
            {{ formatPrice(listing.price) }}
          </div>
        </div>
        <div class="p-6">
          <h3 class="mb-2 text-xl font-bold text-slate-900 line-clamp-2">
            {{ listing.post?.title }}
          </h3>
          <p class="mb-4 text-sm text-slate-600 line-clamp-2">
            {{ listing.post?.excerpt }}
          </p>
          <div class="flex items-center justify-between border-t border-slate-100 pt-4 text-sm text-slate-500">
            <div class="flex items-center">
              <i class="fas fa-location-dot mr-2 text-brand-600"></i>
              {{ listing.kabupaten }}, {{ listing.provinsi }}
            </div>
            <span class="inline-flex items-center gap-1 font-bold text-brand-600 transition-colors group-hover:text-brand-800">
              Detail <i class="fas fa-arrow-right text-xs"></i>
            </span>
          </div>
        </div>
      </article>
    </div>

    <div class="mt-12 text-center">
      <router-link :to="sectionState.buttonLink" class="btn-primary">
        {{ sectionState.buttonText }}
        <i class="fas fa-arrow-right text-xs"></i>
      </router-link>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';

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
  badge: 'Portofolio Layanan',
  title: 'Jelajahi Solusi Kami',
  subtitle: 'Eksplorasi berbagai layanan dan studi kasus yang kami kerjakan untuk klien',
  buttonText: 'Lihat Semua Solusi',
  buttonLink: '/listing',
};

const sectionState = ref({ ...baseSection });
const listings = ref([]);
const categories = ref([{ id: null, name: 'Semua' }]);
const selectedCategory = ref(null);

const LISTING_TYPE = window.LISTING_TYPE || 1;
const LISTING_DISPLAY_IN = window.LISTING_DISPLAY_IN || 8;

const filteredListings = computed(() => {
  if (!selectedCategory.value) return listings.value;
  return listings.value.filter(listing =>
    listing.post?.categories?.some(cat => cat.id === selectedCategory.value)
  );
});

const formatPrice = (price) => {
  if (!price) return 'Hubungi Kami';
  const num = parseFloat(price);
  if (isNaN(num)) return price;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(num);
};

const fetchCategories = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.listings, {
      params: { listing_type: LISTING_TYPE }
    });
    const data = response.data.data || response.data || [];
    const categoriesMap = {};
    data
      .filter(listing => listing.listing_type === LISTING_TYPE)
      .forEach(listing => {
        (listing.post?.categories || []).forEach(cat => {
          if (cat.display_in === LISTING_DISPLAY_IN) {
            categoriesMap[cat.id] = { id: cat.id, name: cat.name, slug: cat.slug };
          }
        });
      });
    categories.value = [{ id: null, name: 'Semua' }, ...Object.values(categoriesMap)];
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
};

const fetchListings = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.listings, {
      params: { listing_type: LISTING_TYPE }
    });
    const data = response?.data?.data || response?.data || [];
    listings.value = data.filter(listing => listing.listing_type === LISTING_TYPE);
  } catch (error) {
    console.warn('Failed to fetch listings', error);
  }
};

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
    try { return JSON.parse(data); } catch (err) { return null; }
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
  const source = (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) || cached || {};
  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');
  const badgeObj = getItemByTag('propertyList_badge34', source)[0] || {};
  const mainObj = getItemByTag('propertyList_main34', source)[0] || {};
  const buttonObj = getItemByTag('propertyList_button34', source)[0] || {};
  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    buttonText: getField(buttonObj, 'title', 'text') || baseSection.buttonText,
    buttonLink: getField(buttonObj, 'link', 'url') || baseSection.buttonLink,
  };
};

watch(() => props.pageData, () => applyContentFromProps(), { deep: true, immediate: true });
onMounted(() => { applyContentFromProps(); fetchCategories(); fetchListings(); });
</script>

<style scoped>
.work-card {
  border: 1px solid rgba(226, 232, 240, 0.9);
  border-radius: 1.375rem;
  background: #ffffff;
  box-shadow: 0 20px 50px -35px rgba(15, 23, 42, 0.45);
  transition: all 0.3s ease;
}
.work-card:hover {
  border-color: rgba(163, 205, 120, 0.9);
  transform: translateY(-5px);
  box-shadow: 0 30px 60px -32px rgba(79, 125, 43, 0.45);
}
.category-pill { border-color: rgba(148, 163, 184, 0.4); border-radius: 0.75rem; border-top-left-radius: 0; }
.category-pill-active {
  border-color: rgba(79, 125, 43, 0.85);
  background: linear-gradient(135deg, #4f7d2b, #34501e);
  color: #fff;
  box-shadow: 0 16px 30px -18px rgba(79, 125, 43, 0.85);
}
.category-pill-idle { background: rgba(255, 255, 255, 0.92); color: rgb(51, 65, 85); }
.category-pill-idle:hover { border-color: rgba(130, 183, 82, 0.7); color: #3f6323; }
</style>
