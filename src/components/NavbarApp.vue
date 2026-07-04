<template>
  <header
    class="nav-shell fixed inset-x-0 top-0 z-50 transition-all duration-300"
    :class="scrolled ? 'nav-scrolled' : ''"
  >
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 md:px-8 lg:px-10">
      <!-- Brand -->
      <router-link to="/" class="flex items-center gap-3" @click="closeMenu">
        <span class="nav-logo leaf-tr flex h-10 w-10 items-center justify-center text-white">
          <i class="fas fa-layer-group"></i>
        </span>
        <span class="text-lg font-extrabold tracking-tight text-slate-900" style="font-family: 'Outfit', sans-serif;">
          {{ brand }}
        </span>
      </router-link>

      <!-- Desktop nav -->
      <nav class="hidden items-center gap-1 lg:flex">
        <router-link
          v-for="item in menu"
          :key="item.to"
          :to="item.to"
          class="nav-link rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition-colors"
          active-class="nav-link-active"
        >
          {{ item.label }}
        </router-link>
      </nav>

      <div class="hidden lg:block">
        <router-link to="/contact" class="btn-primary !px-5 !py-2.5">
          Konsultasi <i class="fas fa-arrow-right text-xs"></i>
        </router-link>
      </div>

      <!-- Mobile toggle -->
      <button
        class="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden"
        aria-label="Toggle menu"
        @click="menuOpen = !menuOpen"
      >
        <i :class="menuOpen ? 'fas fa-xmark' : 'fas fa-bars'"></i>
      </button>
    </div>

    <!-- Mobile menu -->
    <transition name="slide">
      <div v-show="menuOpen" class="border-t border-slate-100 bg-white/95 px-4 py-4 backdrop-blur lg:hidden">
        <router-link
          v-for="item in menu"
          :key="item.to"
          :to="item.to"
          class="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-brand-50"
          active-class="text-brand-700"
          @click="closeMenu"
        >
          {{ item.label }}
        </router-link>
        <router-link to="/contact" class="btn-primary mt-2 w-full" @click="closeMenu">
          Konsultasi <i class="fas fa-arrow-right text-xs"></i>
        </router-link>
      </div>
    </transition>
  </header>
  <div class="h-16"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const brand = 'Compro27';
const menu = [
  { label: 'Beranda', to: '/' },
  { label: 'Solusi', to: '/listing' },
  { label: 'Blog', to: '/blog' },
  { label: 'Kontak', to: '/contact' },
  { label: 'Bantuan', to: '/help' },
];

const menuOpen = ref(false);
const scrolled = ref(false);
const closeMenu = () => { menuOpen.value = false; };
const onScroll = () => { scrolled.value = window.scrollY > 12; };

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }));
onUnmounted(() => window.removeEventListener('scroll', onScroll));
</script>

<style scoped>
.nav-shell {
  background: rgba(248, 250, 252, 0.72);
  backdrop-filter: blur(10px);
}
.nav-scrolled {
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 10px 30px -22px rgba(15, 23, 42, 0.5);
}
.nav-logo {
  background: linear-gradient(135deg, #4f7d2b, #34501e);
  box-shadow: 0 10px 22px -12px rgba(79, 125, 43, 0.9);
}
.nav-link:hover {
  color: #3f6323;
  background: rgba(242, 247, 236, 0.7);
}
.nav-link-active {
  color: #3f6323;
  background: rgba(225, 239, 208, 0.9);
}
.slide-enter-active,
.slide-leave-active {
  transition: all 0.25s ease;
}
.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
