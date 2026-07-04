<template>
  <div id="compro27-app" class="app-shell min-h-screen">
    <NavbarApp />
    <main>
      <router-view />
    </main>
    <FooterPage />
  </div>
</template>

<script setup>
import NavbarApp from '@/components/NavbarApp.vue';
import FooterPage from '@/components/FooterPage.vue';
</script>

<style>
.app-shell {
  font-family: 'Manrope', system-ui, sans-serif;
  background:
    radial-gradient(1100px 520px at 78% -8%, rgba(102, 155, 57, 0.14), transparent 60%),
    radial-gradient(900px 480px at 0% 6%, rgba(130, 183, 82, 0.12), transparent 55%),
    #f4f5ee;
  color: #1c2b16;
}
</style>
