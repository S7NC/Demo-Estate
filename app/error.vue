<script setup lang="ts">
import { ArrowUpRight, House } from 'lucide-vue-next'
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
</script>

<template>
  <main class="error-page">
    <span class="brand-mark"><House :size="29" /></span
    ><span class="eyebrow">A LITTLE OFF THE BEATEN PATH</span>
    <h1>
      {{
        error.statusCode === 404
          ? "This place hasn't found us yet."
          : 'A small pause in your next chapter.'
      }}
    </h1>
    <p>
      {{
        error.statusCode === 404
          ? 'The page you are looking for may have moved. There are still plenty of good places to discover.'
          : 'Something unexpected happened. Head back to the collection and try again.'
      }}
    </p>
    <button class="button button-dark" @click="clearError({ redirect: '/' })">
      Back to the collection <ArrowUpRight :size="18" /></button
    ><span class="error-code">haven. / {{ error.statusCode }}</span>
  </main>
</template>

<style scoped>
.error-page {
  min-height: 100dvh;
  background: var(--paper);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  text-align: center;
  padding: 35px;
  gap: 25px;
}
.error-page > .brand-mark {
  width: 55px;
  height: 60px;
  border-radius: 12px;
  margin: 0 0 15px;
}
.error-page h1 {
  font-size: clamp(30px, 5vw, 55px);
  font-weight: 500;
  max-width: 680px;
  letter-spacing: -1.5px;
  line-height: 1.3;
}
.error-page > p {
  max-width: 430px;
  color: var(--muted);
  line-height: 1.9;
  font-size: 13px;
}
.error-code {
  font-size: 10px;
  color: var(--muted);
  margin-top: 20px;
}
</style>
