<script setup lang="ts">
import {
  ArrowUpRight,
  Heart,
  Menu,
  X,
  ArrowRight,
  Instagram,
  Linkedin,
  House,
} from 'lucide-vue-next'
const route = useRoute()
const { saved } = useSaved()
const mobileOpen = ref(false)
const contactOpen = ref(false)
watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  },
)
</script>

<template>
  <div>
    <header class="site-header">
      <div class="container header-inner">
        <NuxtLink to="/" class="brand" aria-label="Haven home"
          ><span class="brand-mark"><House :size="23" :stroke-width="1.7" /></span>haven<span
            class="brand-dot"
            >.</span
          ></NuxtLink
        >
        <nav class="desktop-nav" aria-label="Main navigation">
          <NuxtLink
            to="/"
            :class="{
              active:
                route.path === '/' &&
                !route.query.intent &&
                !route.query.type &&
                !route.query.saved,
            }"
            >Discover</NuxtLink
          >
          <NuxtLink to="/?intent=sale#properties" :class="{ active: route.query.intent === 'sale' }"
            >Buy</NuxtLink
          >
          <NuxtLink to="/?intent=rent#properties" :class="{ active: route.query.intent === 'rent' }"
            >Rent</NuxtLink
          >
          <NuxtLink
            to="/?type=Industrial#properties"
            :class="{ active: route.query.type === 'Industrial' }"
            >Commercial</NuxtLink
          >
          <NuxtLink to="/#about">Our story</NuxtLink>
        </nav>
        <div class="header-actions">
          <NuxtLink to="/?saved=true#properties" class="saved-nav"
            ><Heart :size="18" /><span
              >Saved<span v-if="saved.length" class="saved-count">{{ saved.length }}</span></span
            ></NuxtLink
          >
          <button class="button button-dark header-contact" @click="contactOpen = true">
            Let's talk <ArrowUpRight :size="17" />
          </button>
          <button
            class="icon-button mobile-toggle"
            :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
            :aria-expanded="mobileOpen"
            @click="mobileOpen = !mobileOpen"
          >
            <X v-if="mobileOpen" /><Menu v-else />
          </button>
        </div>
      </div>
      <nav v-if="mobileOpen" class="mobile-nav" aria-label="Mobile navigation">
        <NuxtLink to="/">Discover</NuxtLink
        ><NuxtLink to="/?intent=sale#properties">Buy a home</NuxtLink
        ><NuxtLink to="/?intent=rent#properties">Find a rental</NuxtLink
        ><NuxtLink to="/?type=Industrial#properties">Commercial spaces</NuxtLink
        ><NuxtLink to="/#about">Our story</NuxtLink>
        <button
          @click="
            () => {
              mobileOpen = false
              contactOpen = true
            }
          "
        >
          Talk to our team <ArrowUpRight :size="16" />
        </button>
      </nav>
    </header>
    <main><slot /></main>
    <footer class="site-footer">
      <div class="container footer-top">
        <div class="footer-intro">
          <NuxtLink to="/" class="brand"
            ><span class="brand-mark"><House :size="23" :stroke-width="1.7" /></span>haven<span
              class="brand-dot"
              >.</span
            ></NuxtLink
          >
          <p>Good spaces. Real connections.<br />A place to call your own.</p>
        </div>
        <div class="footer-column">
          <h3>Find your place</h3>
          <NuxtLink to="/?intent=sale#properties">Properties for sale</NuxtLink
          ><NuxtLink to="/?intent=rent#properties">Properties to rent</NuxtLink
          ><NuxtLink to="/?type=Industrial#properties">Commercial & industrial</NuxtLink>
        </div>
        <div class="footer-column">
          <h3>A little about us</h3>
          <NuxtLink to="/#about">The haven approach</NuxtLink
          ><NuxtLink to="/?saved=true#properties">Your saved properties</NuxtLink
          ><button @click="contactOpen = true">Get in touch <ArrowUpRight :size="13" /></button>
        </div>
        <div class="footer-note">
          <span class="eyebrow">LET'S FIND YOUR NEXT CHAPTER</span
          ><button class="footer-email" @click="contactOpen = true">
            Say hello <ArrowRight :size="23" /></button
          ><span>Cape Town, South Africa</span>
          <div class="social-links">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram (external)"
              ><Instagram :size="17" /></a
            ><a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (external)"
              ><Linkedin :size="17"
            /></a>
          </div>
        </div>
      </div>
      <div class="container footer-bottom">
        <span>&copy; {{ new Date().getFullYear() }} haven. Made for new beginnings.</span
        ><span class="demo-disclaimer"
          ><span /> A thoughtfully built demo. All listings & agents are fictional.</span
        >
      </div>
    </footer>
    <ContactDialog v-if="contactOpen" @close="contactOpen = false" />
  </div>
</template>
