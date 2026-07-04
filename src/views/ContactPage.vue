<template>
  <div class="section-container">
    <div class="section-head">
      <span class="section-kicker">Hubungi Kami</span>
      <h2 class="section-title">Mari Terhubung</h2>
      <p class="section-subtitle">Ceritakan kebutuhan bisnis Anda. Tim kami akan merespons dalam 1x24 jam kerja.</p>
    </div>

    <div class="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.2fr]">
      <!-- Info -->
      <div class="space-y-4">
        <div v-for="info in contactInfo" :key="info.title" class="card flex items-start gap-4 p-6">
          <div class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-violet-600 text-white">
            <i :class="info.icon"></i>
          </div>
          <div class="min-w-0">
            <h3 class="font-bold text-slate-900">{{ info.title }}</h3>
            <a v-if="info.link" :href="info.link" class="mt-1 block break-all text-slate-600 hover:text-brand-700">{{ info.value }}</a>
            <p v-else class="mt-1 text-slate-600">{{ info.value }}</p>
          </div>
        </div>
      </div>

      <!-- Form -->
      <div class="card p-8">
        <form v-if="!submitted" @submit.prevent="handleSubmit" class="space-y-5">
          <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label class="mb-1.5 block text-sm font-semibold text-slate-700">Nama Lengkap</label>
              <input v-model="form.name" type="text" required class="form-input" placeholder="Nama Anda" />
            </div>
            <div>
              <label class="mb-1.5 block text-sm font-semibold text-slate-700">Email</label>
              <input v-model="form.email" type="email" required class="form-input" placeholder="email@perusahaan.com" />
            </div>
          </div>
          <div>
            <label class="mb-1.5 block text-sm font-semibold text-slate-700">Subjek</label>
            <input v-model="form.subject" type="text" class="form-input" placeholder="Perihal" />
          </div>
          <div>
            <label class="mb-1.5 block text-sm font-semibold text-slate-700">Pesan</label>
            <textarea v-model="form.message" rows="5" required class="form-input resize-none" placeholder="Tuliskan kebutuhan Anda..."></textarea>
          </div>
          <button type="submit" class="btn-primary w-full">
            Kirim Pesan <i class="fas fa-paper-plane text-xs"></i>
          </button>
        </form>

        <div v-else class="flex flex-col items-center justify-center py-14 text-center">
          <div class="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-violet-600 text-2xl text-white">
            <i class="fas fa-check"></i>
          </div>
          <h3 class="mt-5 text-xl font-bold text-slate-900">Terima kasih!</h3>
          <p class="mt-2 max-w-sm text-slate-600">Pesan Anda telah kami terima. Tim kami akan segera menghubungi Anda.</p>
          <button class="btn-secondary mt-6" @click="resetForm">Kirim Pesan Lain</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const contactInfo = [
  { icon: 'fas fa-phone', title: 'Telepon', value: '+62 812 3456 7890', link: 'tel:+6281234567890' },
  { icon: 'fas fa-envelope', title: 'Email', value: 'hello@companyprofile.com', link: 'mailto:hello@companyprofile.com' },
  { icon: 'fas fa-map-marker-alt', title: 'Alamat', value: 'Jakarta, Indonesia', link: null },
  { icon: 'fab fa-whatsapp', title: 'WhatsApp', value: '+62 812 3456 7890', link: 'https://wa.me/6281234567890' },
];

const form = ref({ name: '', email: '', subject: '', message: '' });
const submitted = ref(false);

const handleSubmit = () => {
  // Hook up to a real endpoint here if desired.
  submitted.value = true;
};

const resetForm = () => {
  form.value = { name: '', email: '', subject: '', message: '' };
  submitted.value = false;
};
</script>

<style scoped>
.form-input {
  width: 100%;
  border-radius: 0.75rem;
  border: 1px solid rgba(203, 213, 225, 0.9);
  background: #fff;
  padding: 0.7rem 0.9rem;
  font-size: 0.9rem;
  color: #0f172a;
  transition: all 0.2s ease;
}
.form-input:focus {
  outline: none;
  border-color: #669b39;
  box-shadow: 0 0 0 3px rgba(102, 155, 57, 0.18);
}
</style>
