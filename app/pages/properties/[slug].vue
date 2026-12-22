<script setup lang="ts">
import {
  ArrowLeft,
  ArrowUpRight,
  Bath,
  BedDouble,
  Calculator,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Images,
  MapPin,
  Phone,
  Share2,
  ShieldCheck,
  X,
} from 'lucide-vue-next'
import { properties, formatPrice, formatNumber, type Property } from '~/data/properties'

definePageMeta({ key: (route) => route.path })

const route = useRoute()
const property = computed<Property>(() => {
  const listing = properties.find((item) => item.slug === route.params.slug)
  if (!listing) throw createError({ statusCode: 404, statusMessage: 'Property not found' })
  return listing
})
const { saved, toggle } = useSaved()
const isSaved = computed(() => saved.value.includes(property.value.id))
const reference = computed(() => `HVN-${String(property.value.id).padStart(4, '0')}`)
const photos = computed(() => [...new Set([property.value.image, ...property.value.images])])
const lightbox = useTemplateRef<HTMLDialogElement>('lightbox')
const photoIndex = ref(0)
const contactOpen = ref(false)
const shareMessage = ref('')
const shareFallback = ref('')
const shareInput = useTemplateRef<HTMLInputElement>('shareInput')

function openGallery(index = 0) {
  photoIndex.value = index
  lightbox.value?.showModal()
}

function changePhoto(direction: number) {
  photoIndex.value = (photoIndex.value + direction + photos.value.length) % photos.value.length
}

async function shareProperty() {
  const url = window.location.href
  shareMessage.value = ''
  shareFallback.value = ''
  try {
    await navigator.clipboard.writeText(url)
    shareMessage.value = 'Link copied. Share a little possibility.'
  } catch {
    shareMessage.value = 'Could not copy automatically. Select and copy the link below.'
    shareFallback.value = url
    await nextTick()
    shareInput.value?.focus()
    shareInput.value?.select()
  }
}

const mapUrl = computed(() => {
  const { lat, lng } = property.value.coordinates
  const params = new URLSearchParams({
    bbox: `${lng - 0.012},${lat - 0.008},${lng + 0.012},${lat + 0.008}`,
    layer: 'mapnik',
    marker: `${lat},${lng}`,
  })
  return `https://www.openstreetmap.org/export/embed.html?${params}`
})
const mapLink = computed(() => {
  const { lat, lng } = property.value.coordinates
  return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`
})
const relatedProperties = computed(() =>
  properties
    .filter((item) => item.id !== property.value.id)
    .sort((a, b) => {
      const score = (item: Property) =>
        Number(item.intent === property.value.intent) * 2 +
        Number(item.type === property.value.type)
      return score(b) - score(a)
    })
    .slice(0, 3),
)

const depositPercent = ref<number | string>(10)
const interestRate = ref<number | string>(10.5)
const loanYears = ref<number | string>(20)
const validDeposit = computed(
  () =>
    typeof depositPercent.value === 'number' &&
    Number.isFinite(depositPercent.value) &&
    depositPercent.value >= 0 &&
    depositPercent.value <= 100,
)
const validInterest = computed(
  () =>
    typeof interestRate.value === 'number' &&
    Number.isFinite(interestRate.value) &&
    interestRate.value >= 0 &&
    interestRate.value <= 40,
)
const validYears = computed(
  () =>
    typeof loanYears.value === 'number' &&
    Number.isInteger(loanYears.value) &&
    loanYears.value >= 1 &&
    loanYears.value <= 40,
)
const mortgage = computed(() => {
  if (!validDeposit.value || !validInterest.value || !validYears.value) return null
  const deposit = (property.value.price * Number(depositPercent.value)) / 100
  const principal = property.value.price - deposit
  const months = Number(loanYears.value) * 12
  const monthlyRate = Number(interestRate.value) / 1200
  const payment =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate) / -Math.expm1(-months * Math.log1p(monthlyRate))
  return { deposit, principal, payment }
})

useSeoMeta({
  title: () => `${property.value.title} | ${property.value.location} | haven.`,
  description: () => `${formatPrice(property.value)}. ${property.value.description}`,
  ogTitle: () => `${property.value.title} | haven.`,
  ogDescription: () => property.value.description,
  ogImage: () => property.value.image,
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: () => `${property.value.title} | haven.`,
  twitterDescription: () => property.value.description,
  twitterImage: () => property.value.image,
})
</script>

<template>
  <div class="detail-page">
    <div class="container">
      <div class="detail-toolbar">
        <nav class="detail-breadcrumbs" aria-label="Breadcrumb">
          <NuxtLink to="/#properties" class="detail-back"
            ><ArrowLeft :size="16" aria-hidden="true" /> The collection</NuxtLink
          >
          <ChevronRight :size="13" aria-hidden="true" />
          <span aria-current="page">{{ property.location }}</span>
        </nav>
        <div class="detail-actions">
          <button
            type="button"
            class="button button-light detail-action"
            :class="{ 'detail-saved': isSaved }"
            :aria-pressed="isSaved"
            @click="toggle(property.id)"
          >
            <Heart :size="17" :fill="isSaved ? 'currentColor' : 'none'" aria-hidden="true" />
            {{ isSaved ? 'Saved' : 'Save' }}
          </button>
          <button type="button" class="button button-light detail-action" @click="shareProperty">
            <Share2 :size="16" aria-hidden="true" /> Share
          </button>
        </div>
      </div>
      <div class="detail-share" :class="{ 'detail-share-visible': shareMessage }">
        <p role="status">{{ shareMessage }}</p>
        <label v-if="shareFallback" class="detail-share-label"
          >Property link
          <input
            ref="shareInput"
            :value="shareFallback"
            readonly
            type="url"
            @focus="shareInput?.select()"
          />
        </label>
      </div>

      <section class="detail-gallery" aria-label="Property photographs">
        <button
          v-for="(photo, index) in photos.slice(0, 3)"
          :key="photo"
          type="button"
          class="detail-gallery-photo"
          :class="{ 'detail-gallery-main': index === 0 }"
          :aria-label="`Open photo ${index + 1} of ${photos.length} of ${property.title}`"
          aria-haspopup="dialog"
          @click="openGallery(index)"
        >
          <img
            :src="photo"
            :alt="`${property.title}, property photograph ${index + 1}`"
            :width="index === 0 ? 1200 : 600"
            :height="index === 0 ? 900 : 450"
            :fetchpriority="index === 0 ? 'high' : 'auto'"
          />
          <span v-if="index === 0" class="detail-gallery-caption"
            >A PLACE FOR YOUR NEXT CHAPTER.</span
          >
        </button>
        <button
          type="button"
          class="button button-light detail-all-photos"
          aria-haspopup="dialog"
          @click="openGallery()"
        >
          <Images :size="17" aria-hidden="true" /> View all {{ photos.length }} photos
        </button>
      </section>

      <div class="detail-layout">
        <div class="detail-content">
          <header class="detail-intro">
            <div class="detail-badges">
              <span class="status-badge" :class="property.intent">{{
                property.intent === 'sale' ? 'For sale' : 'To rent'
              }}</span>
              <span class="detail-type-badge">{{ property.type }}</span>
              <span v-if="property.isNew" class="detail-new-badge">Just listed</span>
            </div>
            <h1>{{ property.title }}.</h1>
            <p class="detail-location">
              <MapPin :size="17" aria-hidden="true" /> {{ property.location }}
            </p>
            <p class="detail-price">{{ formatPrice(property) }}</p>
            <p class="detail-price-note">
              {{ property.intent === 'rent' ? 'Monthly rental' : 'Asking price'
              }}<template v-if="property.type === 'Industrial'">
                · Excludes VAT where applicable</template
              >
            </p>
            <dl class="detail-stats">
              <div>
                <BedDouble :size="23" :stroke-width="1.5" aria-hidden="true" />
                <dt>Bedrooms</dt>
                <dd>{{ property.bedrooms || 'N/A' }}</dd>
              </div>
              <div>
                <Bath :size="23" :stroke-width="1.5" aria-hidden="true" />
                <dt>Bathrooms</dt>
                <dd>{{ property.bathrooms || 'N/A' }}</dd>
              </div>
              <div>
                <Expand :size="23" :stroke-width="1.5" aria-hidden="true" />
                <dt>{{ property.type === 'Land' ? 'Plot area' : 'Property area' }}</dt>
                <dd>{{ formatNumber(property.area) }} <span>m&sup2;</span></dd>
              </div>
            </dl>
          </header>

          <section class="detail-section" aria-labelledby="about-property">
            <span class="eyebrow">A CLOSER LOOK</span>
            <h2 id="about-property">A little more about this place.</h2>
            <p class="detail-description">{{ property.description }}</p>
          </section>

          <section class="detail-section" aria-labelledby="property-features">
            <h2 id="property-features">The thoughtful details.</h2>
            <p class="detail-section-note">The little things that make a place feel right.</p>
            <ul class="detail-features">
              <li v-for="feature in property.features" :key="feature">
                <span class="detail-feature-check"><Check :size="14" aria-hidden="true" /></span
                >{{ feature }}
              </li>
            </ul>
          </section>

          <section class="detail-section" aria-labelledby="property-location">
            <div class="detail-section-top">
              <div>
                <span class="eyebrow">GET TO KNOW THE AREA</span>
                <h2 id="property-location">Your corner of the Cape.</h2>
              </div>
              <a
                :href="mapLink"
                target="_blank"
                rel="noopener noreferrer"
                class="text-link detail-map-link"
                aria-label="Open location in OpenStreetMap (opens a new tab)"
                >Explore the map <ArrowUpRight :size="17" aria-hidden="true"
              /></a>
            </div>
            <p class="detail-address">
              <MapPin :size="17" aria-hidden="true" />{{ property.address }}
            </p>
            <iframe
              class="detail-map"
              :src="mapUrl"
              :title="`OpenStreetMap showing the approximate location of ${property.title} in ${property.location}`"
              loading="lazy"
              referrerpolicy="no-referrer"
            />
            <p class="detail-map-note">
              Map pin is approximate. This is a demonstration listing, not a verified property
              address.
            </p>
          </section>

          <section
            v-if="property.intent === 'sale'"
            class="detail-section"
            aria-labelledby="mortgage-heading"
          >
            <div class="detail-calculator">
              <div class="detail-calculator-heading">
                <span class="detail-calculator-icon"
                  ><Calculator :size="22" :stroke-width="1.5" aria-hidden="true"
                /></span>
                <div>
                  <span class="eyebrow">PLAN YOUR NEXT CHAPTER</span>
                  <h2 id="mortgage-heading">Make room for the numbers.</h2>
                </div>
              </div>
              <p class="detail-section-note">
                Explore what an approximate monthly bond repayment could look like.
              </p>
              <form class="detail-mortgage-form" aria-label="Mortgage estimate" @submit.prevent>
                <div class="detail-mortgage-inputs">
                  <label for="mortgage-deposit"
                    >Deposit
                    <span class="detail-input-wrap"
                      ><input
                        id="mortgage-deposit"
                        v-model.number="depositPercent"
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        inputmode="decimal"
                        required
                        :aria-invalid="!validDeposit"
                        aria-describedby="mortgage-help"
                      /><span>%</span></span
                    ></label
                  >
                  <label for="mortgage-interest"
                    >Annual interest
                    <span class="detail-input-wrap"
                      ><input
                        id="mortgage-interest"
                        v-model.number="interestRate"
                        type="number"
                        min="0"
                        max="40"
                        step="0.01"
                        inputmode="decimal"
                        required
                        :aria-invalid="!validInterest"
                        aria-describedby="mortgage-help"
                      /><span>%</span></span
                    ></label
                  >
                  <label for="mortgage-years"
                    >Loan term
                    <span class="detail-input-wrap"
                      ><input
                        id="mortgage-years"
                        v-model.number="loanYears"
                        type="number"
                        min="1"
                        max="40"
                        step="1"
                        inputmode="numeric"
                        required
                        :aria-invalid="!validYears"
                        aria-describedby="mortgage-help"
                      /><span>years</span></span
                    ></label
                  >
                </div>
                <p id="mortgage-help" class="detail-input-help">
                  Deposit: 0-100%. Interest: 0-40%. Term: 1-40 whole years.
                </p>
                <div class="detail-mortgage-result" aria-live="polite" aria-atomic="true">
                  <template v-if="mortgage">
                    <span>Estimated monthly repayment</span>
                    <output for="mortgage-deposit mortgage-interest mortgage-years"
                      >{{ formatPrice({ price: Math.round(mortgage.payment) })
                      }}<small> / month</small></output
                    >
                    <dl class="detail-loan-breakdown">
                      <div>
                        <dt>Deposit amount</dt>
                        <dd>{{ formatPrice({ price: Math.round(mortgage.deposit) }) }}</dd>
                      </div>
                      <div>
                        <dt>Loan amount</dt>
                        <dd>{{ formatPrice({ price: Math.round(mortgage.principal) }) }}</dd>
                      </div>
                    </dl>
                  </template>
                  <p v-else class="detail-mortgage-error">
                    Enter valid values within the ranges above to see your estimate.
                  </p>
                </div>
              </form>
              <p class="detail-mortgage-disclaimer">
                Illustrative estimate only, not financial advice or a lending offer. Assumes a fixed
                interest rate and monthly repayments over the full term. Excludes transfer costs,
                bond registration, taxes, insurance and bank fees. Actual rates, eligibility and
                repayments vary. Consult a qualified financial adviser or lender; commercial and
                land finance may have different terms.
              </p>
            </div>
          </section>
          <div class="detail-listing-note">
            <ShieldCheck :size="19" aria-hidden="true" />
            <p>
              A little transparency goes a long way. This is a demo listing with illustrative
              imagery and details. Availability, prices and information are not verified.
            </p>
          </div>
        </div>

        <aside class="detail-sidebar" aria-labelledby="agent-heading">
          <div class="detail-agent-card">
            <span class="eyebrow">A REAL CONVERSATION STARTS HERE</span>
            <h2 id="agent-heading">Meet your local guide.</h2>
            <div class="detail-agent-profile">
              <img
                :src="property.agent.image"
                :alt="`Portrait representing ${property.agent.name}, demo agent`"
                width="80"
                height="80"
                loading="lazy"
              />
              <div>
                <h3>{{ property.agent.name }}</h3>
                <p>{{ property.agent.role }}</p>
              </div>
            </div>
            <p class="detail-agent-intro">
              A question about the space? Want to picture yourself here? Let's take the next step,
              together.
            </p>
            <button
              type="button"
              class="button button-dark detail-viewing"
              aria-haspopup="dialog"
              @click="contactOpen = true"
            >
              Arrange a viewing <ArrowUpRight :size="18" aria-hidden="true" />
            </button>
            <div class="detail-agent-phone">
              <Phone :size="17" aria-hidden="true" />
              <div>
                <span>{{ property.agent.phone }}</span
                ><small>Demo phone number only. Not a real contact.</small>
              </div>
            </div>
            <div class="detail-agent-demo">
              This is a demo agent. Viewing requests demonstrate the enquiry flow; no real viewing
              will be arranged.
            </div>
            <dl class="detail-reference">
              <div>
                <dt>Property reference</dt>
                <dd>{{ reference }}</dd>
              </div>
              <div>
                <dt>Listing type</dt>
                <dd>
                  {{ property.type }} {{ property.intent === 'sale' ? 'for sale' : 'to rent' }}
                </dd>
              </div>
            </dl>
            <span class="detail-agent-signoff">Your next chapter. A little closer.</span>
          </div>
        </aside>
      </div>

      <section class="detail-related" aria-labelledby="related-heading">
        <div class="section-heading detail-related-heading">
          <div>
            <span class="eyebrow">A FEW MORE POSSIBILITIES</span>
            <h2 id="related-heading">Something else to fall for.</h2>
          </div>
          <NuxtLink to="/#properties" class="text-link"
            >Back to the collection <ArrowUpRight :size="18" aria-hidden="true"
          /></NuxtLink>
        </div>
        <div class="property-grid detail-related-grid">
          <PropertyCard
            v-for="listing in relatedProperties"
            :key="listing.id"
            :property="listing"
          />
        </div>
      </section>
    </div>

    <dialog
      ref="lightbox"
      class="detail-lightbox"
      aria-labelledby="lightbox-heading"
      @click="
        (event) => {
          if (event.target === lightbox) lightbox?.close()
        }
      "
      @keydown.left.prevent="changePhoto(-1)"
      @keydown.right.prevent="changePhoto(1)"
    >
      <div class="detail-lightbox-inner">
        <div class="detail-lightbox-header">
          <div>
            <h2 id="lightbox-heading">{{ property.title }}</h2>
            <p>{{ property.location }}</p>
          </div>
          <button
            type="button"
            class="icon-button detail-lightbox-close"
            aria-label="Close photo gallery"
            autofocus
            @click="lightbox?.close()"
          >
            <X :size="23" aria-hidden="true" />
          </button>
        </div>
        <div class="detail-lightbox-stage">
          <img
            :src="photos[photoIndex]"
            :alt="`${property.title}, property photograph ${photoIndex + 1} of ${photos.length}`"
            width="1200"
            height="900"
          /><button
            v-if="photos.length > 1"
            type="button"
            class="icon-button detail-photo-prev"
            aria-label="Previous photo"
            @click="changePhoto(-1)"
          >
            <ChevronLeft :size="26" aria-hidden="true" /></button
          ><button
            v-if="photos.length > 1"
            type="button"
            class="icon-button detail-photo-next"
            aria-label="Next photo"
            @click="changePhoto(1)"
          >
            <ChevronRight :size="26" aria-hidden="true" />
          </button>
        </div>
        <div class="detail-lightbox-footer">
          <p aria-live="polite" aria-atomic="true">
            {{ photoIndex + 1 }} <span>/ {{ photos.length }} photos</span>
          </p>
          <span>Use arrow keys to explore. Esc to close.</span>
        </div>
      </div>
    </dialog>
    <ContactDialog v-if="contactOpen" :property="property" @close="contactOpen = false" />
  </div>
</template>

<style scoped>
.detail-page {
  background: #fff;
  color: var(--ink);
  padding-bottom: 90px;
  font-family: 'DM Sans', sans-serif;
}
.detail-page h1,
.detail-page h2,
.detail-page h3 {
  font-family: 'Manrope', sans-serif;
}
.detail-page button,
.detail-page input {
  font: inherit;
}
.detail-page button {
  cursor: pointer;
}
.detail-page :is(button, a, input):focus-visible {
  outline: 3px solid #728d68;
  outline-offset: 4px;
}
.detail-page svg {
  flex-shrink: 0;
}
.detail-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 28px 0 22px;
}
.detail-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--muted);
  font-size: 12px;
  min-width: 0;
}
.detail-breadcrumbs > span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.detail-back {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: var(--ink);
  white-space: nowrap;
  text-decoration: none;
}
.detail-back:hover {
  color: var(--green);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.detail-actions {
  display: flex;
  gap: 9px;
  flex-shrink: 0;
}
.detail-action {
  min-height: 40px;
  padding: 10px 15px;
  border: 1px solid var(--line);
  font-size: 12px;
  gap: 8px;
}
.detail-action.detail-saved {
  color: var(--green);
  background: #edf2eb;
  border-color: #d3ded0;
}
.detail-share {
  font-size: 12px;
  color: var(--green);
}
.detail-share p {
  margin: 0;
}
.detail-share-visible {
  padding: 0 0 18px;
}
.detail-share-label {
  display: grid;
  gap: 6px;
  max-width: 600px;
  margin-top: 10px;
}
.detail-share-label input {
  min-width: 0;
  width: 100%;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--paper);
  color: var(--ink);
  box-sizing: border-box;
}
.detail-gallery {
  position: relative;
  display: grid;
  grid-template-columns: 1.8fr 1fr;
  grid-template-rows: repeat(2, minmax(0, 235px));
  gap: 12px;
  border-radius: 14px;
  overflow: hidden;
  background: var(--paper);
}
.detail-gallery-photo {
  display: block;
  position: relative;
  border: 0;
  padding: 0;
  overflow: hidden;
  background: var(--paper);
  min-width: 0;
}
.detail-gallery-main {
  grid-row: span 2;
}
.detail-gallery-photo img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  transition: transform 450ms ease;
}
.detail-gallery-photo:hover img {
  transform: scale(1.035);
}
.detail-gallery-photo:focus-visible {
  outline-offset: -6px;
  z-index: 1;
}
.detail-gallery-main::after {
  content: '';
  position: absolute;
  inset: 55% 0 0;
  background: linear-gradient(transparent, #15251a70);
  pointer-events: none;
}
.detail-gallery-caption {
  position: absolute;
  bottom: 26px;
  left: 28px;
  color: #fff;
  font-size: 9px;
  letter-spacing: 2px;
  z-index: 1;
}
.detail-all-photos {
  position: absolute;
  bottom: 20px;
  right: 20px;
  gap: 9px;
  min-height: 42px;
  padding: 12px 17px;
  background: #fff;
  color: var(--ink);
  border: 0;
  font-size: 12px;
  box-shadow: 0 3px 15px #172b2520;
}
.detail-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  align-items: start;
  gap: 64px;
  padding-top: 42px;
}
.detail-content {
  min-width: 0;
}
.detail-badges {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 9px;
  margin-bottom: 18px;
}
.detail-type-badge,
.detail-new-badge {
  border-radius: 4px;
  padding: 6px 10px;
  font-size: 10px;
  font-weight: 500;
  background: var(--paper);
  color: #616b60;
}
.detail-new-badge {
  background: #edf2e8;
  color: var(--green);
}
.detail-intro h1 {
  font-size: clamp(29px, 3vw, 42px);
  font-weight: 500;
  line-height: 1.22;
  letter-spacing: -1.6px;
  margin: 0 0 14px;
  text-wrap: balance;
}
.detail-location {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--muted);
  font-size: 13px;
  margin: 0;
}
.detail-price {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(25px, 2.6vw, 34px);
  font-weight: 600;
  letter-spacing: -1px;
  color: var(--green);
  margin: 25px 0 5px;
}
.detail-price-note {
  margin: 0;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.6;
}
.detail-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin: 30px 0 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  padding: 24px 0;
}
.detail-stats > div {
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: 13px;
  row-gap: 3px;
  align-items: center;
  padding: 0 22px;
  border-right: 1px solid var(--line);
}
.detail-stats > div:first-child {
  padding-left: 0;
}
.detail-stats > div:last-child {
  padding-right: 0;
  border-right: 0;
}
.detail-stats svg {
  grid-row: span 2;
  color: var(--green);
}
.detail-stats dt {
  font-size: 11px;
  color: var(--muted);
}
.detail-stats dd {
  margin: 0;
  font-size: 18px;
  font-weight: 500;
  white-space: nowrap;
}
.detail-stats dd span {
  font-size: 12px;
  font-weight: 400;
}
.detail-section {
  padding-top: 38px;
}
.detail-section h2,
.detail-agent-card h2,
.detail-related h2 {
  font-size: 23px;
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: -0.8px;
  margin: 9px 0 15px;
}
.detail-description {
  font-size: 14px;
  line-height: 1.95;
  color: #6a736a;
  margin: 0;
}
.detail-section-note {
  color: var(--muted);
  font-size: 12px;
  line-height: 1.7;
  margin: -5px 0 22px;
}
.detail-features {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 19px 24px;
  padding: 0;
  margin: 25px 0 0;
  list-style: none;
}
.detail-features li {
  display: flex;
  align-items: center;
  gap: 11px;
  font-size: 12px;
  line-height: 1.6;
}
.detail-feature-check {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 25px;
  height: 25px;
  flex-shrink: 0;
  background: #f0f3eb;
  border-radius: 50%;
  color: var(--green);
}
.detail-section-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
}
.detail-map-link {
  font-size: 11px;
  white-space: nowrap;
}
.detail-address {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.7;
  margin: 0 0 20px;
}
.detail-address svg {
  margin-top: 2px;
}
.detail-map {
  width: 100%;
  height: 290px;
  display: block;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--paper);
  box-sizing: border-box;
}
.detail-map-note {
  color: var(--muted);
  font-size: 10px;
  line-height: 1.6;
  margin: 10px 0 0;
}
.detail-calculator {
  background: var(--paper);
  border: 1px solid var(--line);
  padding: 28px;
  border-radius: 12px;
}
.detail-calculator-heading {
  display: flex;
  align-items: center;
  gap: 13px;
}
.detail-calculator-heading h2 {
  font-size: 21px;
  margin-top: 6px;
}
.detail-calculator-icon {
  display: grid;
  place-items: center;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: #e8eee1;
  color: var(--green);
  flex-shrink: 0;
  margin-bottom: 10px;
}
.detail-calculator .eyebrow {
  font-size: 8px;
  letter-spacing: 1.6px;
}
.detail-mortgage-inputs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.detail-mortgage-inputs label {
  font-size: 11px;
  font-weight: 500;
}
.detail-input-wrap {
  display: flex;
  align-items: center;
  background: #fff;
  border: 1px solid #dce1d7;
  border-radius: 5px;
  margin-top: 9px;
  padding-right: 12px;
}
.detail-input-wrap:focus-within {
  border-color: var(--green);
}
.detail-input-wrap input {
  width: 100%;
  min-width: 0;
  padding: 12px 8px 12px 12px;
  color: var(--ink);
  background: transparent;
  border: 0;
  box-sizing: border-box;
  font-size: 14px;
}
.detail-input-wrap > span {
  color: var(--muted);
  font-size: 11px;
}
.detail-input-wrap input[aria-invalid='true'] {
  box-shadow: inset 0 -2px #a24c3c;
}
.detail-input-help {
  font-size: 10px;
  line-height: 1.6;
  color: var(--muted);
  margin: 10px 0 18px;
}
.detail-mortgage-result {
  background: #eaf0e4;
  border-radius: 7px;
  padding: 21px;
  color: var(--green);
}
.detail-mortgage-result > span {
  display: block;
  font-size: 11px;
}
.detail-mortgage-result output {
  display: block;
  font-family: 'Manrope', sans-serif;
  font-size: 31px;
  font-weight: 600;
  letter-spacing: -1px;
  margin: 8px 0 18px;
}
.detail-mortgage-result output small {
  font-family: 'DM Sans', sans-serif;
  font-size: 11px;
  letter-spacing: 0;
  font-weight: 400;
  white-space: nowrap;
}
.detail-loan-breakdown {
  display: flex;
  gap: 32px;
  border-top: 1px solid #d5dece;
  padding-top: 15px;
  margin: 0;
}
.detail-loan-breakdown dt {
  font-size: 10px;
  opacity: 0.75;
}
.detail-loan-breakdown dd {
  font-size: 13px;
  font-weight: 500;
  margin: 5px 0 0;
}
.detail-mortgage-error {
  font-size: 12px;
  line-height: 1.7;
  margin: 0;
}
.detail-mortgage-disclaimer {
  font-size: 10px;
  line-height: 1.8;
  color: var(--muted);
  margin: 17px 0 0;
}
.detail-listing-note {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  margin-top: 32px;
  padding: 18px 0;
  color: var(--muted);
  border-top: 1px solid var(--line);
}
.detail-listing-note svg {
  color: var(--green);
  margin-top: 2px;
}
.detail-listing-note p {
  font-size: 10px;
  line-height: 1.8;
  margin: 0;
}
.detail-sidebar {
  position: sticky;
  top: 100px;
}
.detail-agent-card {
  padding: 28px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 8px 35px #23352d05;
}
.detail-agent-card > .eyebrow {
  font-size: 8px;
  letter-spacing: 1.4px;
}
.detail-agent-card h2 {
  font-size: 22px;
  margin: 11px 0 25px;
}
.detail-agent-profile {
  display: flex;
  align-items: center;
  gap: 14px;
}
.detail-agent-profile img {
  width: 65px;
  height: 65px;
  object-fit: cover;
  border-radius: 50%;
  flex-shrink: 0;
}
.detail-agent-profile h3 {
  font-size: 15px;
  margin: 0 0 6px;
  font-weight: 600;
  letter-spacing: -0.3px;
}
.detail-agent-profile p {
  font-size: 10px;
  line-height: 1.7;
  color: var(--muted);
  margin: 0;
}
.detail-agent-intro {
  font-size: 12px;
  line-height: 1.85;
  color: var(--muted);
  margin: 23px 0;
}
.detail-viewing {
  width: 100%;
  justify-content: space-between;
  min-height: 49px;
  font-size: 12px;
  padding: 15px 19px;
}
.detail-agent-phone {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  margin-top: 21px;
}
.detail-agent-phone svg {
  margin-top: 2px;
  color: var(--green);
}
.detail-agent-phone span {
  display: block;
  font-size: 14px;
  font-weight: 500;
}
.detail-agent-phone small {
  display: block;
  font-size: 9px;
  line-height: 1.6;
  color: var(--muted);
  margin-top: 5px;
}
.detail-agent-demo {
  color: #687460;
  background: var(--paper);
  font-size: 10px;
  line-height: 1.7;
  padding: 12px;
  border-radius: 5px;
  margin-top: 19px;
}
.detail-reference {
  margin: 22px 0 0;
  padding-top: 19px;
  border-top: 1px solid var(--line);
}
.detail-reference > div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 10px;
  line-height: 1.7;
  margin-bottom: 9px;
}
.detail-reference dt {
  color: var(--muted);
}
.detail-reference dd {
  margin: 0;
  text-align: right;
}
.detail-agent-signoff {
  display: block;
  border-top: 1px solid var(--line);
  padding-top: 18px;
  margin-top: 19px;
  color: var(--muted);
  font-size: 10px;
  text-align: center;
}
.detail-related {
  margin-top: 65px;
  padding-top: 45px;
  border-top: 1px solid var(--line);
}
.detail-related-heading {
  gap: 20px;
  margin-bottom: 28px;
}
.detail-related h2 {
  font-size: 30px;
  margin-bottom: 0;
  letter-spacing: -1.2px;
}
.detail-related-heading > a {
  font-size: 12px;
}
.detail-related-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.detail-lightbox {
  width: min(1120px, calc(100vw - 48px));
  max-width: none;
  max-height: calc(100dvh - 40px);
  border: 0;
  padding: 0;
  border-radius: 12px;
  color: #fff;
  background: #18271f;
  overflow: auto;
  overscroll-behavior: contain;
}
.detail-lightbox::backdrop {
  background: #0c1914e8;
  backdrop-filter: blur(7px);
}
.detail-lightbox-inner {
  padding: 22px;
}
.detail-lightbox-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 20px;
}
.detail-lightbox-header h2 {
  font-size: 18px;
  font-weight: 500;
  margin: 0 0 6px;
  letter-spacing: -0.4px;
}
.detail-lightbox-header p {
  color: #bcc7bf;
  font-size: 11px;
  margin: 0;
}
.detail-lightbox-close {
  background: #ffffff12;
  color: #fff;
  border: 1px solid #ffffff25;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 50%;
}
.detail-lightbox-stage {
  position: relative;
  background: #101c16;
  border-radius: 6px;
  overflow: hidden;
}
.detail-lightbox-stage > img {
  display: block;
  width: 100%;
  height: min(65dvh, 680px);
  object-fit: contain;
}
.detail-photo-prev,
.detail-photo-next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  background: #ffffffee;
  color: var(--green);
  border: 0;
  border-radius: 50%;
}
.detail-photo-prev {
  left: 16px;
}
.detail-photo-next {
  right: 16px;
}
.detail-lightbox-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding-top: 17px;
  font-size: 11px;
}
.detail-lightbox-footer p {
  margin: 0;
}
.detail-lightbox-footer p span,
.detail-lightbox-footer > span {
  color: #bcc7bf;
}
@media (min-width: 1440px) {
  .detail-gallery {
    grid-template-rows: repeat(2, minmax(0, 270px));
  }
}
@media (max-width: 1100px) {
  .detail-layout {
    grid-template-columns: minmax(0, 1fr) 300px;
    gap: 32px;
  }
  .detail-agent-card {
    padding: 22px;
  }
  .detail-gallery {
    grid-template-rows: repeat(2, minmax(0, 200px));
  }
  .detail-stats > div {
    padding: 0 13px;
    column-gap: 9px;
  }
  .detail-stats dd {
    font-size: 16px;
  }
  .detail-section-top {
    align-items: flex-start;
    flex-direction: column;
    gap: 0;
  }
  .detail-map-link {
    margin: 0 0 17px;
  }
  .detail-calculator {
    padding: 22px;
  }
  .detail-calculator-heading h2 {
    font-size: 19px;
  }
  .detail-calculator-heading {
    gap: 10px;
  }
}
@media (max-width: 850px) {
  .detail-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
    padding-top: 30px;
  }
  .detail-sidebar {
    position: static;
  }
  .detail-agent-card {
    padding: 28px;
  }
  .detail-agent-card h2 {
    margin-bottom: 20px;
  }
  .detail-agent-profile img {
    width: 72px;
    height: 72px;
  }
  .detail-agent-profile h3 {
    font-size: 17px;
  }
  .detail-agent-profile p {
    font-size: 12px;
  }
  .detail-agent-card > .eyebrow {
    font-size: 9px;
  }
  .detail-agent-intro {
    margin: 18px 0;
  }
  .detail-reference > div {
    font-size: 12px;
  }
  .detail-agent-phone small {
    font-size: 11px;
  }
  .detail-related {
    margin-top: 45px;
  }
  .detail-related-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .detail-section-top {
    flex-direction: row;
    align-items: center;
    gap: 15px;
  }
  .detail-map-link {
    margin: 0;
  }
  .detail-stats > div {
    padding: 0 24px;
    column-gap: 14px;
  }
}
@media (max-width: 600px) {
  .detail-page {
    padding-bottom: 48px;
  }
  .detail-toolbar {
    flex-wrap: wrap;
    gap: 16px;
    padding: 20px 0 17px;
  }
  .detail-breadcrumbs {
    width: 100%;
    font-size: 11px;
    gap: 8px;
  }
  .detail-actions {
    margin-left: auto;
  }
  .detail-action {
    min-height: 42px;
    padding: 10px 16px;
  }
  .detail-gallery {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: 260px 105px;
    gap: 6px;
    border-radius: 10px;
  }
  .detail-gallery-main {
    grid-column: span 2;
    grid-row: auto;
  }
  .detail-gallery-caption {
    bottom: 19px;
    left: 18px;
    font-size: 7px;
    letter-spacing: 1.5px;
  }
  .detail-all-photos {
    bottom: 15px;
    right: 12px;
    padding: 11px 13px;
    font-size: 11px;
    min-height: 44px;
  }
  .detail-intro h1 {
    font-size: 31px;
    letter-spacing: -1.2px;
  }
  .detail-badges {
    margin-bottom: 16px;
  }
  .detail-price {
    font-size: 29px;
    margin-top: 22px;
  }
  .detail-price-note {
    font-size: 10px;
  }
  .detail-stats {
    padding: 20px 0;
    margin-top: 25px;
  }
  .detail-stats > div {
    padding: 0 13px;
    column-gap: 7px;
    row-gap: 5px;
  }
  .detail-stats svg {
    width: 19px;
    height: 19px;
  }
  .detail-stats dt {
    font-size: 9px;
  }
  .detail-stats dd {
    font-size: 16px;
  }
  .detail-stats dd span {
    font-size: 10px;
  }
  .detail-section {
    padding-top: 30px;
  }
  .detail-section h2 {
    font-size: 22px;
    letter-spacing: -0.7px;
  }
  .detail-description {
    font-size: 13px;
    line-height: 1.9;
  }
  .detail-features {
    gap: 17px 15px;
    margin-top: 21px;
  }
  .detail-features li {
    font-size: 11px;
    gap: 8px;
    align-items: flex-start;
  }
  .detail-feature-check {
    width: 22px;
    height: 22px;
  }
  .detail-section-top {
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
  }
  .detail-map-link {
    margin-bottom: 18px;
    min-height: 24px;
  }
  .detail-map {
    height: 250px;
  }
  .detail-calculator {
    padding: 22px 17px;
  }
  .detail-calculator-heading {
    align-items: flex-start;
  }
  .detail-calculator-heading h2 {
    font-size: 20px;
    margin-bottom: 17px;
  }
  .detail-calculator-icon {
    width: 37px;
    height: 37px;
    margin-top: 3px;
  }
  .detail-calculator .eyebrow {
    font-size: 7px;
    letter-spacing: 1px;
  }
  .detail-mortgage-inputs {
    gap: 8px;
  }
  .detail-mortgage-inputs label {
    font-size: 10px;
  }
  .detail-input-wrap {
    padding-right: 8px;
  }
  .detail-input-wrap input {
    padding: 13px 3px 13px 8px;
    font-size: 13px;
  }
  .detail-input-wrap > span {
    font-size: 10px;
  }
  .detail-mortgage-result {
    padding: 18px 15px;
  }
  .detail-mortgage-result output {
    font-size: 29px;
  }
  .detail-loan-breakdown {
    gap: 25px;
  }
  .detail-agent-card {
    padding: 24px;
  }
  .detail-agent-card h2 {
    font-size: 24px;
  }
  .detail-viewing {
    min-height: 52px;
  }
  .detail-agent-demo {
    font-size: 11px;
  }
  .detail-related {
    padding-top: 30px;
  }
  .detail-related-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 19px;
  }
  .detail-related h2 {
    font-size: 27px;
  }
  .detail-related-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
  .detail-lightbox {
    width: calc(100vw - 20px);
    max-height: calc(100dvh - 20px);
    border-radius: 9px;
  }
  .detail-lightbox-inner {
    padding: 14px;
  }
  .detail-lightbox-header {
    gap: 12px;
    margin-bottom: 16px;
  }
  .detail-lightbox-header h2 {
    font-size: 15px;
    line-height: 1.5;
  }
  .detail-lightbox-header p {
    font-size: 10px;
  }
  .detail-lightbox-stage > img {
    height: min(60dvh, 540px);
  }
  .detail-photo-prev,
  .detail-photo-next {
    width: 44px;
    height: 44px;
  }
  .detail-photo-prev {
    left: 6px;
  }
  .detail-photo-next {
    right: 6px;
  }
  .detail-lightbox-footer {
    flex-wrap: wrap;
    font-size: 10px;
    gap: 10px;
  }
}
@media (max-width: 360px) {
  .detail-stats > div {
    grid-template-columns: 1fr;
    padding: 0 10px;
  }
  .detail-stats svg {
    grid-row: auto;
    margin-bottom: 4px;
  }
  .detail-features {
    grid-template-columns: 1fr;
  }
  .detail-mortgage-inputs {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .detail-gallery {
    grid-template-rows: 230px 90px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .detail-gallery-photo img {
    transition: none;
  }
  .detail-gallery-photo:hover img {
    transform: none;
  }
}
</style>
