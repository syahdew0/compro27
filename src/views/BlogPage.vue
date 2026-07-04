<template>
  <div class="section-container">
    <div class="section-head">
      <span class="section-kicker">Blog &amp; Insight</span>
      <h2 class="section-title">Artikel Terbaru</h2>
      <p class="section-subtitle">Wawasan, tips, dan studi kasus seputar strategi bisnis dan pertumbuhan perusahaan.</p>
    </div>

    <div v-if="isLoading" class="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
      <div v-for="n in 6" :key="n" class="h-80 animate-pulse rounded-2.5xl bg-slate-200/70"></div>
    </div>

    <div v-else-if="!posts.length" class="py-20 text-center">
      <i class="fas fa-newspaper mb-4 text-4xl text-slate-300"></i>
      <p class="text-slate-500">Belum ada artikel yang dipublikasikan.</p>
    </div>

    <div v-else class="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
      <article v-for="post in posts" :key="post.id" class="group card overflow-hidden">
        <div class="relative h-48 overflow-hidden">
          <img
            :src="post.thumbnail_url || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80'"
            :alt="post.title"
            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div class="p-6">
          <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-brand-600">
            {{ post.category_name || 'Artikel' }}
          </p>
          <h3 class="mb-2 text-lg font-bold text-slate-900 line-clamp-2">{{ post.title }}</h3>
          <p class="text-sm text-slate-600 line-clamp-3">{{ stripHtml(post.excerpt || post.content) }}</p>
          <div class="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-400">
            <span>{{ formatDate(post.created_at || post.published_at) }}</span>
            <span class="font-bold text-brand-600 group-hover:text-violet-600">Baca <i class="fas fa-arrow-right text-[10px]"></i></span>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';

const posts = ref([]);
const isLoading = ref(true);

const stripHtml = (html) => {
  if (!html) return '';
  if (typeof DOMParser === 'undefined') return String(html);
  const doc = new DOMParser().parseFromString(String(html), 'text/html');
  return doc.body.textContent || '';
};

const formatDate = (value) => {
  if (!value) return '';
  const d = new Date(value);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};

const fetchPosts = async () => {
  isLoading.value = true;
  try {
    const response = await axios.get(API_ENDPOINTS.posts);
    const data = response?.data?.data || response?.data || [];
    posts.value = Array.isArray(data) ? data : [];
  } catch (error) {
    console.warn('Failed to fetch posts', error);
    posts.value = [];
  } finally {
    isLoading.value = false;
  }
};

onMounted(fetchPosts);
</script>
