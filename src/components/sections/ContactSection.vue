<template>
  <section class="section-container">
    <div class="contact-shell relative overflow-hidden rounded-[2rem] p-6 md:p-10">
      <div class="contact-orb contact-orb-1"></div>
      <div class="contact-orb contact-orb-2"></div>
      <div class="diag-stripes absolute bottom-0 left-0 h-24 w-40 text-white/10"></div>

      <div class="relative grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div class="contact-main-card leaf-tl p-8 md:p-10">
          <span class="brand-label brand-label-light">{{ sectionState.badge }}</span>
          <h2 class="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl" style="font-family:'Outfit',sans-serif;">
            {{ sectionState.title }}
          </h2>
          <p class="mt-5 max-w-xl text-base leading-relaxed text-brand-100 md:text-lg">{{ sectionState.subtitle }}</p>
          <router-link to="/contact" class="btn-secondary mt-8 !bg-white !text-brand-700">
            Hubungi Sekarang <i class="fas fa-arrow-right text-sm"></i>
          </router-link>
        </div>

        <div class="grid content-start gap-4">
          <div v-for="(info, index) in sectionState.contactInfo" :key="index" class="contact-info-card leaf-br p-5 md:p-6">
            <div class="flex items-start gap-4">
              <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-violet-600 text-white">
                <i :class="info.icon || 'fas fa-info'" class="text-lg"></i>
              </div>
              <div class="min-w-0">
                <h3 class="font-bold text-slate-900">{{ info.title }}</h3>
                <a v-if="info.link || info.Link" :href="info.link || info.Link" class="mt-1 block break-all text-slate-600 transition-colors hover:text-brand-700">{{ info.link || info.Link }}</a>
                <p v-else class="mt-1 text-slate-600">{{ info.content }}</p>
              </div>
            </div>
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
const props = defineProps({ pageData: { type: Object, default: () => ({}) } });

const baseSection = {
  badge: 'Hubungi Kami',
  title: 'Mari Diskusikan Kebutuhan Bisnis Anda',
  subtitle: 'Hubungi kami untuk konsultasi awal dan temukan solusi paling tepat untuk perusahaan Anda',
  contactInfo: [
    { icon: 'fas fa-phone', title: 'Telepon', link: 'tel:+6281234567890' },
    { icon: 'fas fa-envelope', title: 'Email', link: 'mailto:hello@companyprofile.com' },
    { icon: 'fas fa-map-marker-alt', title: 'Alamat', content: 'Jakarta, Indonesia' },
  ],
};

const sectionState = ref({ ...baseSection });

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
  const badgeObj = getItemByTag('contact_home_badge34', source)[0] || {};
  const mainObj = getItemByTag('contact_home_main34', source)[0] || {};
  const infoObjs = getItemByTag('contact_home_info34', source);
  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    contactInfo: infoObjs.length > 0
      ? infoObjs.map(info => ({ icon: getField(info, 'icon', 'iconClass'), title: getField(info, 'title', 'name'), link: getField(info, 'link', 'Link'), content: getField(info, 'content', 'description') }))
      : baseSection.contactInfo,
  };
};

watch(() => props.pageData, () => applyContentFromProps(), { deep: true, immediate: true });
onMounted(() => { applyContentFromProps(); });
</script>

<style scoped>
.contact-shell {
  background:
    radial-gradient(700px 380px at 15% 15%, rgba(52, 80, 30, 0.55), transparent 60%),
    linear-gradient(135deg, #2b411a 0%, #3f6323 55%, #1f3314 100%);
  border: 1px solid rgba(130, 183, 82, 0.35);
  box-shadow: 0 40px 80px -50px rgba(43, 65, 26, 0.9);
}
.contact-orb {
  position: absolute;
  border-radius: 9999px;
  filter: blur(70px);
}
.contact-orb-1 { top: -60px; right: -40px; height: 220px; width: 220px; background: rgba(130, 183, 82, 0.28); }
.contact-orb-2 { bottom: -80px; left: -50px; height: 260px; width: 260px; background: rgba(52, 80, 30, 0.4); }
.contact-main-card {
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(6px);
}
.contact-info-card {
  border: 1px solid rgba(226, 232, 240, 0.6);
  background: rgba(255, 255, 255, 0.95);
}
</style>
