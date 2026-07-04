<template>
  <div class="section-container">
    <div class="section-head">
      <span class="section-kicker">Portofolio</span>
      <h2 class="section-title">Semua Solusi &amp; Layanan</h2>
      <p class="section-subtitle">Jelajahi seluruh layanan dan studi kasus yang kami tawarkan untuk mendukung pertumbuhan bisnis Anda.</p>
    </div>

    <!-- Filters -->
    <div class="mb-10 flex flex-wrap justify-center gap-3">
      <button
        v-for="category in categories"
        :key="category.id"
        @click="selectedCategory = category.id"
        :class="[
          'category-pill rounded-full border px-5 py-2.5 text-sm font-semibold transition-all',
          selectedCategory === category.id ? 'category-pill-active' : 'category-pill-idle'
        ]"
      >
        {{ category.name }}
      </button>
    </div>

    <!-- Loading -->
    <div v-if="isLoading" class="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
      <div v-for="n in 6" :key="n" class="h-80 animate-pulse rounded-2.5xl bg-slate-200/70"></div>
    </div>

    <!-- Empty -->
    <div v-else-if="!filteredListings.length" class="py-20 text-center">
      <i class="fas fa-folder-open mb-4 text-4xl text-slate-300"></i>
      <p class="text-slate-500">Belum ada solusi pada kategori ini.</p>
    </div>

    <!-- Grid -->
    <div v-else class="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="listing in filteredListings"
        :key="listing.post_id"
        class="group card cursor-pointer overflow-hidden"
        @click="$router.push(`/listing/${listing.post_id}`)"
      >
        <div class="relative h-56 overflow-hidden">
          <img
            :src="listing.post?.thumbnail_url || 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80'"
            :alt="listing.post?.title"
            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div class="absolute right-4 top-4 rounded-full bg-gradient-to-r from-brand-600 to-violet-600 px-3 py-1 text-sm font-bold text-white shadow-md">
            {{ formatPrice(listing.price) }}
          </div>
        </div>
        <div class="p-6">
          <h3 class="mb-2 text-xl font-bold text-slate-900 line-clamp-2">{{ listing.post?.title }}</h3>
          <p class="mb-4 text-sm text-slate-600 line-clamp-2">{{ listing.post?.excerpt }}</p>
          <div class="flex items-center justify-between border-t border-slate-100 pt-4 text-sm text-slate-500">
            <span class="flex items-center"><i class="fas fa-location-dot mr-2 text-brand-600"></i>{{ listing.kabupaten }}, {{ listing.provinsi }}</span>
            <span class="inline-flex items-center gap-1 font-bold text-brand-600 group-hover:text-violet-600">Detail <i class="fas fa-arrow-right text-xs"></i></span>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';

const listings = ref([]);
const categories = ref([{ id: null, name: 'Semua' }]);
const selectedCategory = ref(null);
const isLoading = ref(true);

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
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);
};

const fetchData = async () => {
  isLoading.value = true;
  try {
    const response = await axios.get(API_ENDPOINTS.listings, { params: { listing_type: LISTING_TYPE } });
    const data = response?.data?.data || response?.data || [];
    listings.value = data.filter(listing => listing.listing_type === LISTING_TYPE);

    const categoriesMap = {};
    listings.value.forEach(listing => {
      (listing.post?.categories || []).forEach(cat => {
        if (cat.display_in === LISTING_DISPLAY_IN) {
          categoriesMap[cat.id] = { id: cat.id, name: cat.name, slug: cat.slug };
        }
      });
    });
    categories.value = [{ id: null, name: 'Semua' }, ...Object.values(categoriesMap)];
  } catch (error) {
    console.warn('Failed to fetch listings', error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(fetchData);
</script>

<style scoped>
.category-pill { border-color: rgba(148, 163, 184, 0.4); }
.category-pill-active {
  border-color: rgba(79, 125, 43, 0.85);
  background: linear-gradient(135deg, #4f7d2b, #34501e);
  color: #fff;
  box-shadow: 0 16px 30px -18px rgba(79, 125, 43, 0.85);
}
.category-pill-idle { background: rgba(255, 255, 255, 0.92); color: rgb(51, 65, 85); }
.category-pill-idle:hover { border-color: rgba(130, 183, 82, 0.7); color: #3f6323; }
</style>
