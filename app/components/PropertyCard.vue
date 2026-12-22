<script setup lang="ts">
import {
  ArrowUpRight,
  Heart,
  MapPin,
  BedDouble,
  Bath,
  Expand,
  Warehouse,
  Trees,
} from 'lucide-vue-next'
import { formatPrice, formatNumber, type Property } from '~/data/properties'
defineProps<{ property: Property; index?: number }>()
const { saved, toggle } = useSaved()
</script>

<template>
  <article class="property-card">
    <div class="property-photo">
      <NuxtLink :to="`/properties/${property.slug}`" :aria-label="`View ${property.title}`"
        ><img
          :src="property.image"
          :alt="property.title"
          :loading="(index ?? 10) < 3 ? 'eager' : 'lazy'"
          width="640"
          height="460" /><span class="photo-hover">Take a look <ArrowUpRight :size="18" /></span
      ></NuxtLink>
      <div class="property-badges">
        <span class="status-badge" :class="property.intent">{{
          property.intent === 'sale' ? 'For sale' : 'To rent'
        }}</span
        ><span v-if="property.isNew" class="new-badge">Just listed</span>
      </div>
      <button
        class="favorite-button"
        :class="{ 'is-saved': saved.includes(property.id) }"
        :aria-label="`${saved.includes(property.id) ? 'Unsave' : 'Save'} ${property.title}`"
        :aria-pressed="saved.includes(property.id)"
        @click="toggle(property.id)"
      >
        <Heart
          :size="18"
          :fill="saved.includes(property.id) ? 'currentColor' : 'none'"
          :stroke-width="1.7"
        />
      </button>
      <span class="photo-type">{{ property.type }}</span>
    </div>
    <div class="property-info">
      <div class="price-row">
        <NuxtLink :to="`/properties/${property.slug}`" class="property-price"
          >{{ formatPrice(property)
          }}<span v-if="property.intent === 'rent'"> / month</span></NuxtLink
        ><ArrowUpRight :size="19" class="property-arrow" />
      </div>
      <h3>
        <NuxtLink :to="`/properties/${property.slug}`">{{ property.title }}</NuxtLink>
      </h3>
      <p class="property-location">
        <MapPin :size="14" :stroke-width="1.7" /> {{ property.location }}
      </p>
      <div class="property-specs">
        <template v-if="property.bedrooms"
          ><span><BedDouble :size="17" />{{ property.bedrooms }} beds</span
          ><span><Bath :size="17" />{{ property.bathrooms }} baths</span></template
        ><template v-else
          ><span
            ><Warehouse v-if="property.type === 'Industrial'" :size="17" /><Trees
              v-else
              :size="17"
            />{{ property.type === 'Industrial' ? 'Industrial' : 'Vacant land' }}</span
          ></template
        ><span><Expand :size="15" />{{ formatNumber(property.area) }} m&sup2;</span>
      </div>
    </div>
  </article>
</template>
