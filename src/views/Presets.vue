<script setup lang="ts">
import { galleryPresets } from '@/data/preset-gallery'
import { clone } from '@/utils'

const { installed } = useSignatures()

const selectedPreset = computed(() => (installed.value as (typeof galleryPresets)[number]).presetId)

function applyPreset(preset: (typeof galleryPresets)[number]) {
  installed.value = clone(preset)
}

function field(preset: (typeof galleryPresets)[number], label: string) {
  return String(preset.tools.basic.find(item => item.label === label)?.value || '')
}

const templateNumber = (name: string) => name.replace('SignatureTemplate', '')
</script>

<template>
  <LayoutsDefault>
    <div class="presets-page">
      <div class="presets-heading">
        <div>
          <h1>Presets</h1>
          <p>Choose a ready-made signature and customize it with your details.</p>
        </div>
        <span>{{ galleryPresets.length }} presets</span>
      </div>

      <div class="presets-grid">
        <button
          v-for="preset in galleryPresets"
          :key="preset.presetId"
          type="button"
          class="preset-card"
          :class="{ 'preset-card-selected': selectedPreset === preset.presetId }"
          :aria-pressed="selectedPreset === preset.presetId"
          @click="applyPreset(preset)"
        >
          <div class="preset-thumbnail">
            <div
              class="preset-paper"
              :class="`preset-paper-${templateNumber(preset.name)}`"
              :style="{ '--preset-color': preset.tools.options.mainColor }"
            >
              <div class="preset-main">
                <img
                  class="preset-avatar"
                  :src="field(preset, 'Avatar')"
                  alt=""
                >
                <div class="preset-details">
                  <strong>{{ field(preset, 'Full Name') }}</strong>
                  <span>{{ field(preset, 'Job Title') }} · {{ preset.company }}</span>
                  <span>{{ field(preset, 'Website') }} · {{ field(preset, 'Email') }}</span>
                  <span>{{ field(preset, 'Phone') }}</span>
                </div>
              </div>
              <div
                v-if="preset.feature === 'banner'"
                class="preset-feature preset-banner"
              >
                <b>SUPER SALE</b><span>Discover our latest offer →</span>
              </div>
              <div
                v-else-if="preset.feature === 'event'"
                class="preset-feature preset-event"
              >
                <b>LIVE EVENT</b><span>Reserve your spot →</span>
              </div>
              <div
                v-else-if="preset.feature === 'cta'"
                class="preset-cta"
              >
                Get in touch →
              </div>
            </div>
          </div>
          <div class="preset-info">
            <strong>{{ preset.title }}</strong>
            <span class="preset-company">{{ preset.company }}</span>
            <div class="preset-tags">
              <span>{{ preset.category }}</span>
              <span>Template #{{ templateNumber(preset.name) }}</span>
            </div>
          </div>
        </button>
      </div>
    </div>
  </LayoutsDefault>
</template>

<style scoped>
.presets-page {
  padding: 4px 0 24px;
}
.presets-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 22px;
}
.presets-heading h1 {
  font-size: 24px;
  font-weight: 650;
  line-height: 1.3;
}
.presets-heading p {
  margin: 4px 0 0;
  color: var(--muted-foreground);
  font-size: 13px;
}
.presets-heading > span {
  flex: none;
  color: var(--muted-foreground);
  font-size: 12px;
}
.presets-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.preset-card {
  display: block;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--background);
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}
.preset-card:hover,
.preset-card:focus-visible {
  border-color: var(--primary);
  outline: none;
}
.preset-card-selected {
  border-color: var(--primary);
  box-shadow: 0 0 0 2px var(--primary);
}
.preset-thumbnail {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 190px;
  padding: 18px;
  background: var(--secondary);
}
.preset-paper {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  width: 100%;
  max-width: 300px;
  height: 128px;
  padding: 9px;
  overflow: hidden;
  border-radius: 7px;
  background: white;
  color: #141b2a;
  box-shadow: 0 1px 5px #0001;
}
.preset-main {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.preset-avatar {
  flex: none;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  object-fit: cover;
}
.preset-details {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 2px;
  font-size: 7px;
  line-height: 1.25;
}
.preset-details strong {
  color: var(--preset-color);
  font-size: 10px;
}
.preset-details span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.preset-feature {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-height: 34px;
  padding: 5px 8px;
  font-size: 8px;
}
.preset-feature b {
  font-size: 12px;
}
.preset-banner {
  background: #ffe34e;
  color: #142037;
}
.preset-event {
  background: #fff0e9;
  color: #ad4b24;
}
.preset-cta {
  align-self: flex-start;
  padding: 4px 7px;
  border: 1px solid var(--preset-color);
  color: var(--preset-color);
  font-size: 8px;
  font-weight: 700;
}
.preset-paper-6,
.preset-paper-7 {
  background: #141924;
  color: white;
}
.preset-paper-6 .preset-details strong,
.preset-paper-7 .preset-details strong {
  color: white;
}
.preset-paper-8,
.preset-paper-9 {
  background: #fff8f0;
}
.preset-paper-3 .preset-main,
.preset-paper-5 .preset-main {
  padding-bottom: 7px;
  border-bottom: 5px solid var(--preset-color);
}
.preset-paper-2 .preset-main,
.preset-paper-4 .preset-main {
  padding-left: 6px;
  border-left: 4px solid var(--preset-color);
}
.preset-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px;
}
.preset-info > strong {
  overflow: hidden;
  font-size: 17px;
  font-weight: 650;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.preset-company {
  overflow: hidden;
  color: var(--muted-foreground);
  font-size: 14px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.preset-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 6px;
  font-size: 12px;
  font-weight: 600;
}
.preset-tags span {
  padding: 3px 8px;
  border: 1px solid var(--border);
  border-radius: 8px;
}
.preset-tags span:first-child {
  border-color: transparent;
  background: var(--secondary);
}
@media (max-width: 1050px) {
  .presets-grid {
    grid-template-columns: 1fr;
  }
}
</style>
