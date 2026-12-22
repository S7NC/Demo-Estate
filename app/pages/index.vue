<script setup lang="ts">
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  MapPin,
  Building2,
  Wallet,
  SlidersHorizontal,
  LayoutGrid,
  List,
  ChevronLeft,
  ChevronRight,
  X,
  Check,
  Heart,
  ShieldCheck,
  Handshake,
  Sprout,
  MoveUpRight,
} from 'lucide-vue-next'
import { properties } from '~/data/properties'

const route = useRoute()
const router = useRouter()
const { saved } = useSaved()
const location = ref(String(route.query.q || ''))
const propertyType = ref(String(route.query.type || ''))
const budget = ref(String(route.query.max || ''))
const filterDialog = useTemplateRef('filterDialog')
const minPrice = ref('')
const maxPrice = ref('')
const bedrooms = ref('')
const onlyNew = ref(false)
const view = ref<'grid' | 'list'>('grid')
const contactOpen = ref(false)
const pageSize = 9
const intent = computed(() => String(route.query.intent || ''))
const activeType = computed(() => String(route.query.type || ''))
const savedOnly = computed(() => route.query.saved === 'true')
const sort = computed({
  get: () => String(route.query.sort || 'recommended'),
  set: (value) => updateFilters({ sort: value }),
})
const priceOptions = computed(() =>
  intent.value === 'rent'
    ? [
        { value: '15000', label: 'Up to R 15,000 / month' },
        { value: '30000', label: 'Up to R 30,000 / month' },
        { value: '60000', label: 'Up to R 60,000 / month' },
      ]
    : [
        { value: '3000000', label: 'Up to R 3 million' },
        { value: '6000000', label: 'Up to R 6 million' },
        { value: '10000000', label: 'Up to R 10 million' },
      ],
)
const categories = [
  { label: 'All properties', value: '' },
  { label: 'Houses', value: 'House' },
  { label: 'Apartments', value: 'Apartment' },
  { label: 'Townhouses', value: 'Townhouse' },
  { label: 'Industrial', value: 'Industrial' },
  { label: 'Land', value: 'Land' },
]
const locations = [...new Set(properties.map((property) => property.location.split(',')[0]))]
const filtered = computed(() => {
  const q = String(route.query.q || '')
    .toLowerCase()
    .trim()
  const results = properties.filter((property) => {
    return (
      (!q ||
        `${property.title} ${property.location} ${property.address} ${property.type}`
          .toLowerCase()
          .includes(q)) &&
      (!intent.value || property.intent === intent.value) &&
      (!activeType.value || property.type === activeType.value) &&
      (!route.query.min || property.price >= Number(route.query.min)) &&
      (!route.query.max || property.price <= Number(route.query.max)) &&
      (!route.query.beds || property.bedrooms >= Number(route.query.beds)) &&
      (route.query.new !== 'true' || property.isNew) &&
      (!savedOnly.value || saved.value.includes(property.id))
    )
  })
  if (sort.value === 'price-low') results.sort((a, b) => a.price - b.price)
  if (sort.value === 'price-high') results.sort((a, b) => b.price - a.price)
  if (sort.value === 'newest')
    results.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id)
  return results
})
const pageCount = computed(() => Math.ceil(filtered.value.length / pageSize))
const currentPage = computed(() =>
  Math.min(Math.max(1, Math.floor(Number(route.query.page)) || 1), pageCount.value || 1),
)
const visibleProperties = computed(() =>
  filtered.value.slice((currentPage.value - 1) * pageSize, currentPage.value * pageSize),
)
const hasFilters = computed(() =>
  ['q', 'type', 'intent', 'min', 'max', 'beds', 'new', 'saved'].some((key) => !!route.query[key]),
)
const extraFilterCount = computed(
  () => ['min', 'beds', 'new'].filter((key) => !!route.query[key]).length,
)

watch(
  () => route.query,
  () => {
    location.value = String(route.query.q || '')
    propertyType.value = String(route.query.type || '')
    budget.value = String(route.query.max || '')
  },
)
function updateFilters(values: Record<string, string>) {
  const query = { ...route.query, ...values }
  delete query.page
  for (const key of Object.keys(query)) if (!query[key]) delete query[key]
  return router.replace({ path: '/', query, hash: '#properties' })
}
function search() {
  updateFilters({ q: location.value, type: propertyType.value, max: budget.value })
}
function setIntent(value: string) {
  updateFilters({
    intent: value,
    max: '',
    min: '',
    type: activeType.value === 'Industrial' ? '' : activeType.value,
  })
}
function showFilters() {
  minPrice.value = String(route.query.min || '')
  maxPrice.value = String(route.query.max || '')
  bedrooms.value = String(route.query.beds || '')
  onlyNew.value = route.query.new === 'true'
  filterDialog.value?.showModal()
}
function applyFilters() {
  if (minPrice.value && maxPrice.value && Number(minPrice.value) > Number(maxPrice.value)) return
  updateFilters({
    min: minPrice.value,
    max: maxPrice.value,
    beds: bedrooms.value,
    new: onlyNew.value ? 'true' : '',
  })
  filterDialog.value?.close()
}
function changePage(page: number) {
  router.replace({ query: { ...route.query, page: String(page) }, hash: '#properties' })
  document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })
}
function reset() {
  router.replace({ path: '/', hash: '#properties' })
}

useSeoMeta({
  title: 'haven. | A place for your next chapter',
  description:
    'Find your kind of place. Discover 21 thoughtfully selected homes, apartments and industrial spaces for sale and rent in Cape Town.',
})
</script>

<template>
  <div>
    <section class="hero-section container">
      <div class="hero">
        <img
          class="hero-image"
          src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=2400&q=85"
          alt="Beautiful modern home surrounded by greenery"
          fetchpriority="high"
          width="2400"
          height="1400"
        />
        <div class="hero-shade" />
        <div class="hero-copy">
          <span class="hero-eyebrow"><span /> NOT JUST A PROPERTY. A POSSIBILITY.</span>
          <h1>Your next chapter<br />starts <span>here.</span></h1>
          <p>
            A home to grow in. A space to dream bigger.<br class="desktop-break" />
            Let's find a place that feels like you.
          </p>
          <a href="#properties" class="hero-explore"
            >Explore the collection <span><ArrowUpRight :size="19" /></span
          ></a>
        </div>
        <NuxtLink :to="`/properties/${properties[0]!.slug}`" class="hero-feature"
          ><span class="feature-symbol"><MoveUpRight :size="24" :stroke-width="1.3" /></span
          ><span
            ><span class="feature-eyebrow">A LITTLE INSPIRATION</span
            ><strong>Life looks good from here.</strong><span>Camps Bay, Cape Town</span></span
          ></NuxtLink
        >
        <span class="hero-photo-caption">SPACES WORTH COMING HOME TO.</span>
      </div>
      <div class="search-panel">
        <div class="search-panel-top">
          <div class="intent-tabs" aria-label="Property purpose">
            <button
              :class="{ selected: !intent && activeType !== 'Industrial' }"
              @click="setIntent('')"
            >
              Explore all</button
            ><button
              :class="{ selected: intent === 'sale' && activeType !== 'Industrial' }"
              @click="setIntent('sale')"
            >
              Buy a home</button
            ><button
              :class="{ selected: intent === 'rent' && activeType !== 'Industrial' }"
              @click="setIntent('rent')"
            >
              Rent a home</button
            ><button
              :class="{ selected: activeType === 'Industrial' }"
              @click="updateFilters({ type: 'Industrial', intent: '', max: '', min: '' })"
            >
              Find a workspace
            </button>
          </div>
          <span class="search-caption"><MapPin :size="13" /> Cape Town & beyond</span>
        </div>
        <form class="property-search" @submit.prevent="search">
          <label class="search-field location-field"
            ><MapPin :size="20" /><span
              ><span class="field-label">Where feels like home?</span
              ><input
                v-model="location"
                placeholder="City, suburb or neighbourhood"
                list="locations"
                aria-label="City, suburb or neighbourhood" /><datalist id="locations">
                <option v-for="place in locations" :key="place" :value="place" /></datalist></span
          ></label>
          <label class="search-field"
            ><Building2 :size="20" /><span
              ><span class="field-label">Property type</span
              ><select v-model="propertyType" aria-label="Property type">
                <option value="">All property types</option>
                <option
                  v-for="category in categories.slice(1)"
                  :key="category.value"
                  :value="category.value"
                >
                  {{ category.label }}
                </option>
              </select></span
            ></label
          >
          <label class="search-field budget-field"
            ><Wallet :size="20" /><span
              ><span class="field-label">Your budget</span
              ><select v-model="budget" aria-label="Maximum price">
                <option value="">Any price</option>
                <option v-for="option in priceOptions" :key="option.value" :value="option.value">
                  {{ option.label }}
                </option>
              </select></span
            ></label
          >
          <button type="submit" class="button button-dark search-button">
            <Search :size="18" /> Find my place <ArrowUpRight :size="17" />
          </button>
        </form>
      </div>
      <div class="hero-bottom">
        <div class="hero-people">
          <div class="avatar-stack">
            <img
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=80&h=80&q=80"
              alt=""
            /><img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80"
              alt=""
            /><img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&h=80&q=80"
              alt=""
            />
          </div>
          <p>
            Real people. Local knowledge.<br /><strong>A more personal way to property.</strong>
          </p>
        </div>
        <div class="hero-values">
          <span><Check :size="15" /> 21 handpicked properties</span
          ><span><Check :size="15" /> Local expertise, always</span
          ><span><Check :size="15" /> Your next chapter, simplified</span>
        </div>
      </div>
    </section>

    <section id="properties" class="collection-section container">
      <div class="section-heading">
        <div>
          <span class="eyebrow"><span class="tiny-line" /> THE COLLECTION</span>
          <h2>{{ savedOnly ? 'The places you love.' : "Somewhere, you'll feel at home." }}</h2>
        </div>
        <p>
          {{
            savedOnly
              ? 'Your shortlist. Your possibilities.'
              : 'Considered spaces. A little something for everyone.'
          }}<br />{{
            savedOnly ? 'All your favourites, in one place.' : 'Find the one that feels right.'
          }}
        </p>
      </div>
      <div class="collection-toolbar">
        <div class="category-tabs" aria-label="Filter by property category">
          <button
            v-for="category in categories"
            :key="category.value"
            :class="{ active: activeType === category.value }"
            @click="updateFilters({ type: category.value })"
          >
            {{ category.label
            }}<span v-if="!category.value" class="category-count">{{ properties.length }}</span>
          </button>
        </div>
        <button class="button filter-button" @click="showFilters">
          <SlidersHorizontal :size="16" /> Filters
          <span v-if="extraFilterCount" class="filter-count">{{ extraFilterCount }}</span>
        </button>
      </div>
      <div class="results-toolbar">
        <p aria-live="polite">
          <strong
            >{{ filtered.length }} {{ filtered.length === 1 ? 'property' : 'properties' }}</strong
          >
          {{ savedOnly ? 'in your collection' : 'to start your next chapter'
          }}<button v-if="hasFilters" class="clear-filters" @click="reset">
            Clear filters <X :size="12" />
          </button>
        </p>
        <div class="results-controls">
          <label class="sort-label"
            >Sort by:
            <select v-model="sort" aria-label="Sort properties">
              <option value="recommended">Recommended</option>
              <option value="newest">Just listed</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select></label
          >
          <div class="view-switch">
            <button
              :class="{ active: view === 'grid' }"
              aria-label="Grid view"
              :aria-pressed="view === 'grid'"
              @click="view = 'grid'"
            >
              <LayoutGrid :size="16" /></button
            ><button
              :class="{ active: view === 'list' }"
              aria-label="List view"
              :aria-pressed="view === 'list'"
              @click="view = 'list'"
            >
              <List :size="18" />
            </button>
          </div>
        </div>
      </div>
      <div
        v-if="visibleProperties.length"
        class="property-grid"
        :class="{ 'list-view': view === 'list' }"
      >
        <PropertyCard
          v-for="(property, index) in visibleProperties"
          :key="property.id"
          :property="property"
          :index="index"
        />
      </div>
      <div v-else class="empty-state">
        <span class="empty-icon"
          ><Heart v-if="savedOnly" :size="30" /><Search v-else :size="30"
        /></span>
        <h3>{{ savedOnly ? 'Your next chapter is waiting.' : 'A little room to explore?' }}</h3>
        <p>
          {{
            savedOnly
              ? 'Tap the heart on any property to keep it here for later.'
              : 'No properties match just yet. Try another suburb or adjust your filters.'
          }}
        </p>
        <button class="button button-dark" @click="reset">
          Explore all properties <ArrowUpRight :size="17" />
        </button>
      </div>
      <div v-if="pageCount > 1" class="pagination-row">
        <span
          >Showing {{ (currentPage - 1) * pageSize + 1 }}–{{
            Math.min(currentPage * pageSize, filtered.length)
          }}
          of {{ filtered.length }} properties</span
        >
        <nav class="pagination" aria-label="Property pages">
          <button
            :disabled="currentPage === 1"
            aria-label="Previous page"
            @click="changePage(currentPage - 1)"
          >
            <ChevronLeft :size="17" /></button
          ><button
            v-for="page in pageCount"
            :key="page"
            :class="{ active: page === currentPage }"
            :aria-current="page === currentPage ? 'page' : undefined"
            :aria-label="`Page ${page}`"
            @click="changePage(page)"
          >
            {{ page }}</button
          ><button
            :disabled="currentPage === pageCount"
            aria-label="Next page"
            @click="changePage(currentPage + 1)"
          >
            <ChevronRight :size="17" />
          </button>
        </nav>
        <span class="pagination-note">A place for every possibility.</span>
      </div>
    </section>

    <section class="neighbourhood-section container">
      <div class="section-heading">
        <div>
          <span class="eyebrow"><span class="tiny-line" /> A FEEL FOR THE NEIGHBOURHOOD</span>
          <h2>Find your corner of the Cape.</h2>
        </div>
        <button class="text-link" @click="reset">
          Explore all areas <ArrowUpRight :size="18" />
        </button>
      </div>
      <div class="neighbourhood-grid">
        <button
          class="neighbourhood-card"
          @click="
            updateFilters({
              q: 'Sea Point',
              type: '',
              intent: '',
              min: '',
              max: '',
              beds: '',
              saved: '',
            })
          "
        >
          <img
            src="https://images.unsplash.com/photo-1576485375217-d6a95e34d043?auto=format&fit=crop&w=900&q=85"
            alt="Cape Town's spectacular coastline"
            loading="lazy"
          /><span class="neighbourhood-shade" /><span class="neighbourhood-copy"
            ><span>COASTAL LIVING</span><strong>Sea Point</strong
            ><span>Salt air. Sunset walks. Your pace.</span></span
          ><span class="neighbourhood-arrow"><ArrowUpRight :size="20" /></span></button
        ><button
          class="neighbourhood-card"
          @click="
            updateFilters({
              q: 'Constantia',
              type: '',
              intent: '',
              min: '',
              max: '',
              beds: '',
              saved: '',
            })
          "
        >
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"
            alt="A warm and welcoming home in the leafy southern suburbs"
            loading="lazy"
          /><span class="neighbourhood-shade" /><span class="neighbourhood-copy"
            ><span>ROOM TO PUT DOWN ROOTS</span><strong>Constantia</strong
            ><span>A little greener. A little quieter.</span></span
          ><span class="neighbourhood-arrow"><ArrowUpRight :size="20" /></span></button
        ><button
          class="neighbourhood-card"
          @click="
            updateFilters({
              q: '',
              type: 'Industrial',
              intent: '',
              min: '',
              max: '',
              beds: '',
              saved: '',
            })
          "
        >
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85"
            alt="Industrial warehouse space ready for a growing business"
            loading="lazy"
          /><span class="neighbourhood-shade" /><span class="neighbourhood-copy"
            ><span>BIG IDEAS NEED SPACE</span><strong>Room for business</strong
            ><span>Places to build what's next.</span></span
          ><span class="neighbourhood-arrow"><ArrowUpRight :size="20" /></span>
        </button>
      </div>
    </section>

    <section id="about" class="about-section container">
      <div class="about-art">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85"
          alt="Thoughtfully designed, sunlit living space"
          loading="lazy"
        /><span class="about-photo-note"
          ><Sprout :size="21" /> A little more human.<br />A lot more home.</span
        >
      </div>
      <div class="about-copy">
        <span class="eyebrow"><span class="tiny-line" /> THE HAVEN APPROACH</span>
        <h2>Property is personal.<br />We keep it that way.</h2>
        <p>
          Finding your place is about more than square metres and a postcode. It's the morning
          light, the neighbourhood coffee, the space to grow into who you're becoming.
        </p>
        <p>
          We're here for all of it. With local insight, honest advice, and a collection of places we
          think you'll love.
        </p>
        <div class="about-promises">
          <span><Handshake :size="20" /> People before property</span
          ><span><ShieldCheck :size="20" /> Guidance you can trust</span>
        </div>
        <button class="button button-dark" @click="contactOpen = true">
          Meet your next chapter <ArrowUpRight :size="17" />
        </button>
      </div>
    </section>

    <section class="cta-section container">
      <div>
        <span class="eyebrow">SOMETHING NEW IS AROUND THE CORNER</span>
        <h2>Not sure where to start?<br />Let's find your way home.</h2>
      </div>
      <div class="cta-action">
        <p>A question, a wishlist, or a big idea.<br />We're all ears.</p>
        <button class="button button-light" @click="contactOpen = true">
          Let's have a conversation <ArrowUpRight :size="18" />
        </button>
      </div>
      <span class="cta-decoration" aria-hidden="true">h.</span>
    </section>

    <dialog
      ref="filterDialog"
      aria-labelledby="filter-heading"
      class="filter-dialog"
      @click="
        (event) => {
          if (event.target === filterDialog) filterDialog?.close()
        }
      "
    >
      <button
        class="dialog-close icon-button"
        aria-label="Close filters"
        @click="filterDialog?.close()"
      >
        <X :size="20" /></button
      ><span class="eyebrow">MAKE IT YOURS</span>
      <h2 id="filter-heading">A little more specific.</h2>
      <p>Fine-tune your search for the right fit.</p>
      <form class="enquiry-form" @submit.prevent="applyFilters">
        <div class="form-two">
          <label
            >Minimum price (R)<input
              v-model="minPrice"
              type="number"
              min="0"
              max="1000000000"
              placeholder="No minimum" /></label
          ><label
            >Maximum price (R)<input
              v-model="maxPrice"
              type="number"
              :min="minPrice || 0"
              max="1000000000"
              placeholder="No maximum"
          /></label>
        </div>
        <small v-if="!intent"
          >Prices are total for sales and monthly for rentals. Choose Buy or Rent to compare like
          for like.</small
        ><label
          >Minimum bedrooms<select v-model="bedrooms">
            <option value="">Any number</option>
            <option value="1">1+ bedroom</option>
            <option value="2">2+ bedrooms</option>
            <option value="3">3+ bedrooms</option>
            <option value="4">4+ bedrooms</option>
            <option value="5">5+ bedrooms</option>
          </select></label
        ><label class="checkbox-label"
          ><input v-model="onlyNew" type="checkbox" /> Only show just-listed properties</label
        ><button class="button button-dark" type="submit">
          Find my place <ArrowRight :size="17" />
        </button>
      </form>
    </dialog>
    <ContactDialog v-if="contactOpen" @close="contactOpen = false" />
  </div>
</template>
