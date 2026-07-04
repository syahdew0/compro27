<template>
  <div>
    <HeroSection :page-data="pageData" />
    <AboutSection :page-data="pageData" />
    <ServicesSection :page-data="pageData" />
    <CompanyListSection :page-data="pageData" />
    <TestimonialsSection :page-data="pageData" />
    <FAQSection :page-data="pageData" />
    <ContactSection :page-data="pageData" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';

import HeroSection from '@/components/sections/HeroSection.vue';
import AboutSection from '@/components/sections/AboutSection.vue';
import ServicesSection from '@/components/sections/ServicesSection.vue';
import CompanyListSection from '@/components/sections/companyListSection.vue';
import TestimonialsSection from '@/components/sections/TestimonialsSection.vue';
import FAQSection from '@/components/sections/FAQSection.vue';
import ContactSection from '@/components/sections/ContactSection.vue';

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

const pageData = ref({});

// Normalize a page's content items into a { tag: [items...] } map.
const buildTagMap = (page) => {
  const map = {};
  if (!page || typeof page !== 'object') return map;

  const collections = [
    page.contents,
    page.content,
    page.sections,
    page.components,
    page.items,
    page.data,
  ].filter(Array.isArray);

  // Fallback: page itself might already be a { tag: value } dictionary.
  if (!collections.length && !Array.isArray(page)) {
    return page;
  }

  collections.forEach((collection) => {
    collection.forEach((item) => {
      if (!item || typeof item !== 'object') return;
      const tag = item.tag || item.key || item.name;
      if (!tag) return;
      const value = item.value !== undefined ? item.value : item;
      if (!map[tag]) map[tag] = [];
      map[tag].push(value);
    });
  });

  return map;
};

const findHomePage = (payload) => {
  const list = payload?.data || payload || [];
  if (!Array.isArray(list)) return list;
  return (
    list.find((p) => {
      const name = String(p?.title || p?.name || p?.slug || '').toLowerCase();
      return name === 'home' || name === 'beranda' || p?.is_home;
    }) || list[0] || null
  );
};

const loadFromCache = () => {
  try {
    const raw = localStorage.getItem(HOME_STORAGE_KEY);
    if (raw) pageData.value = JSON.parse(raw);
  } catch (error) {
    console.warn('Failed to read cached home data', error);
  }
};

const fetchHomeData = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.customPages);
    const homePage = findHomePage(response?.data);
    const map = buildTagMap(homePage);
    if (map && Object.keys(map).length) {
      pageData.value = map;
      try {
        localStorage.setItem(HOME_STORAGE_KEY, JSON.stringify(map));
      } catch (error) {
        console.warn('Failed to cache home data', error);
      }
    }
  } catch (error) {
    console.warn('Failed to fetch home page data, using cache/defaults', error);
  }
};

onMounted(() => {
  loadFromCache();
  fetchHomeData();
});
</script>
