<template>
  <div class="section-container">
    <router-link to="/listing" class="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-violet-600">
      <i class="fas fa-arrow-left text-xs"></i> Kembali ke Solusi
    </router-link>

    <div v-if="isLoading" class="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div class="h-96 animate-pulse rounded-2.5xl bg-slate-200/70"></div>
      <div class="h-96 animate-pulse rounded-2.5xl bg-slate-200/70"></div>
    </div>

    <div v-else-if="!listing" class="py-20 text-center">
      <i class="fas fa-triangle-exclamation mb-4 text-4xl text-slate-300"></i>
      <p class="text-slate-500">Data tidak ditemukan.</p>
    </div>

    <div v-else class="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
      <!-- Media + body -->
      <div>
        <div class="overflow-hidden rounded-[2rem] border border-brand-100 shadow-soft">
          <img
            :src="listing.post?.thumbnail_url || 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80'"
            :alt="listing.post?.title"
            class="h-[380px] w-full object-cover"
          />
        </div>
        <h1 class="mt-8 text-3xl font-extrabold text-slate-900 md:text-4xl" style="font-family:'Outfit',sans-serif;">
          {{ listing.post?.title }}
        </h1>
        <div class="mt-3 flex items-center gap-2 text-sm text-slate-500">
          <i class="fas fa-location-dot text-brand-600"></i>
          {{ listing.kabupaten }}, {{ listing.provinsi }}
        </div>
        <div
          class="prose prose-slate mt-6 max-w-none text-slate-600"
          v-html="listing.post?.content || listing.post?.excerpt || 'Tidak ada deskripsi.'"
        ></div>
      </div>

      <!-- Sidebar -->
      <aside class="lg:sticky lg:top-28 lg:h-fit">
        <div class="card p-7">
          <p class="text-sm text-slate-500">Mulai dari</p>
          <p class="mt-1 text-3xl font-extrabold text-gradient" style="font-family:'Outfit',sans-serif;">
            {{ formatPrice(listing.price) }}
          </p>
          <div class="mt-6 space-y-3 border-t border-slate-100 pt-6 text-sm">
            <div v-for="cat in listing.post?.categories || []" :key="cat.id" class="flex items-center gap-2 text-slate-600">
              <i class="fas fa-tag text-brand-500"></i> {{ cat.name }}
            </div>
          </div>
          <router-link to="/contact" class="btn-primary mt-7 w-full">
            Konsultasi Sekarang <i class="fas fa-arrow-right text-xs"></i>
          </router-link>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';

const route = useRoute();
const listing = ref(null);
const isLoading = ref(true);

const formatPrice = (price) => {
  if (!price) return 'Hubungi Kami';
  const num = parseFloat(price);
  if (isNaN(num)) return price;
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);
};

const fetchDetail = async () => {
  isLoading.value = true;
  try {
    const response = await axios.get(API_ENDPOINTS.listingDetail(route.params.id));
    listing.value = response?.data?.data || response?.data || null;
  } catch (error) {
    console.warn('Failed to fetch listing detail', error);
    listing.value = null;
  } finally {
    isLoading.value = false;
  }
};

onMounted(fetchDetail);
</script>
