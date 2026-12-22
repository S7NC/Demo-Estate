<script setup lang="ts">
import { X, ArrowUpRight, Check, LoaderCircle, House } from 'lucide-vue-next'
import type { Property } from '~/data/properties'
const props = defineProps<{ property?: Property }>()
const emit = defineEmits<{ close: [] }>()
const dialog = useTemplateRef('dialog')
const sent = ref(false)
const pending = ref(false)
const error = ref('')
const form = reactive({
  name: '',
  email: '',
  phone: '',
  date: '',
  message: props.property ? `Hi, I'd like to arrange a viewing of ${props.property.title}.` : '',
})
const minDate = new Date().toLocaleDateString('en-CA')
onMounted(() => dialog.value?.showModal())
async function submit() {
  pending.value = true
  error.value = ''
  try {
    await $fetch('/api/enquiries', {
      method: 'POST',
      body: { ...form, propertyId: props.property?.id },
    })
    sent.value = true
  } catch (e: any) {
    error.value = e?.data?.statusMessage || 'We could not send your enquiry. Please try again.'
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <dialog
    aria-labelledby="contact-heading"
    ref="dialog"
    class="contact-dialog"
    @close="emit('close')"
    @click="
      (event) => {
        if (event.target === dialog) dialog?.close()
      }
    "
  >
    <button class="dialog-close icon-button" aria-label="Close enquiry" @click="dialog?.close()">
      <X :size="21" />
    </button>
    <div v-if="sent" class="success-state" role="status">
      <span class="success-icon"><Check :size="30" /></span
      ><span class="eyebrow">A NEW BEGINNING</span>
      <h2 id="contact-heading">You're on the list.</h2>
      <p>
        Your demo enquiry has been received. In a live site, your haven agent would be in touch to
        help with your next chapter.
      </p>
      <div class="demo-callout">This is a demo. No agent will contact you.</div>
      <button class="button button-dark" @click="dialog?.close()">
        Keep exploring <ArrowUpRight :size="17" />
      </button>
    </div>
    <template v-else>
      <span class="dialog-brand"><House :size="23" /></span
      ><span class="eyebrow">LET'S MAKE YOURSELF AT HOME</span>
      <h2 id="contact-heading">
        {{ property ? 'See it for yourself.' : 'Good things start with hello.' }}
      </h2>
      <p class="dialog-intro">
        {{
          property
            ? `Arrange a viewing of ${property.title.toLowerCase()}.`
            : 'Buying, renting, or just exploring? We would love to help.'
        }}
      </p>
      <form class="enquiry-form" @submit.prevent="submit">
        <label
          >Your name<input
            v-model="form.name"
            required
            maxlength="100"
            placeholder="First and last name"
            autocomplete="name"
        /></label>
        <div class="form-two">
          <label
            >Email address<input
              v-model="form.email"
              required
              type="email"
              maxlength="200"
              placeholder="you@example.com"
              autocomplete="email" /></label
          ><label
            >Phone <span>(optional)</span
            ><input
              v-model="form.phone"
              type="tel"
              maxlength="30"
              placeholder="+27"
              autocomplete="tel"
          /></label>
        </div>
        <label v-if="property"
          >Preferred viewing date <span>(optional)</span
          ><input v-model="form.date" type="date" :min="minDate"
        /></label>
        <label
          >A little more about what you need<textarea
            v-model="form.message"
            required
            minlength="10"
            maxlength="3000"
            rows="3"
            placeholder="Tell us what you're looking for..."
          />
        </label>
        <p v-if="error" class="form-error" role="alert">{{ error }}</p>
        <button class="button button-dark submit-enquiry" :disabled="pending" type="submit">
          {{
            pending
              ? 'Sending your enquiry...'
              : property
                ? 'Request a viewing'
                : 'Send your enquiry'
          }}<LoaderCircle v-if="pending" class="spin" :size="18" /><ArrowUpRight
            v-else
            :size="18"
          />
        </button>
        <p class="form-disclaimer">
          Demo only. Enquiries are stored locally on this demo server and are not sent to an agent.
          Please do not enter sensitive information.
        </p>
      </form>
    </template>
  </dialog>
</template>
