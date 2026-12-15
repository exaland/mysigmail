<script setup lang="ts">
import { presets } from '@/data/presets'
import { clone } from '@/utils'

const { installed } = useSignatures()

const categories = [
  'Business',
  'Business',
  'Sales',
  'Creative',
  'Marketing',
  'Sales',
  'Education',
  'Education',
  'Sales',
  'Business',
  'Food',
]

const selectedPreset = computed(() => (installed.value as (typeof presets)[number]).presetName)

function applyPreset(preset: (typeof presets)[number]) {
  const signature = clone(preset)
  const avatar = signature.tools.basic.find(item => item.type === 'image')
  if (avatar && String(avatar.value).startsWith('undefined/'))
    avatar.value = '/assets/avatar.png'

  signature.tools.addons.forEach((addon) => {
    if (addon.type === 'banner' && addon.value.image.startsWith('undefined/'))
      addon.value.image = '/assets/mysigmail-promo-banner.png'
  })

  installed.value = signature
}

function field(preset: (typeof presets)[number], label: string) {
  return String(preset.tools.basic.find(item => item.label === label)?.value || '')
}

function initial(preset: (typeof presets)[number]) {
  return field(preset, 'Full Name').charAt(0).toUpperCase() || 'M'
}
</script>

<template>
  <LayoutsDefault>
    <div class="presets-page">
      <div class="presets-heading">
        <div>
          <h1>Presets</h1>
          <p>Choose a ready-made signature and customize it with your details.</p>
        </div>
        <span>{{ presets.length }} presets</span>
      </div>

      <div class="presets-grid">
        <button
          v-for="(preset, index) in presets"
          :key="preset.presetName"
          type="button"
          class="preset-card"
          :class="{ 'preset-card-selected': selectedPreset === preset.presetName }"
          :aria-pressed="selectedPreset === preset.presetName"
          @click="applyPreset(preset)"
        >
          <div class="preset-thumbnail">
            <div class="preset-paper">
              <span
                class="preset-avatar"
                :style="{ backgroundColor: preset.tools.options.mainColor }"
              >{{ initial(preset) }}</span>
              <div class="preset-details">
                <strong>{{ field(preset, 'Full Name') }}</strong>
                <span>{{ field(preset, 'Job Title') }} · {{ field(preset, 'Company') }}</span>
                <span :style="{ color: preset.tools.options.mainColor }">{{
                  field(preset, 'Website')
                }}</span>
                <span>{{ field(preset, 'Email') }}</span>
                <span>{{ field(preset, 'Phone') }}</span>
              </div>
            </div>
          </div>
          <div class="preset-info">
            <strong>{{ field(preset, 'Job Title') || preset.label }}</strong>
            <span class="preset-company">{{ field(preset, 'Company') }}</span>
            <div class="preset-tags">
              <span>{{ categories[index] }}</span>
              <span>{{ preset.label.replace('Preset', 'Template') }}</span>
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
  align-items: center;
  gap: 10px;
  width: 100%;
  max-width: 300px;
  min-height: 112px;
  padding: 12px;
  overflow: hidden;
  border-radius: 7px;
  background: white;
  color: #141b2a;
  box-shadow: 0 1px 5px #0001;
}
.preset-avatar {
  display: grid;
  flex: none;
  place-items: center;
  width: 54px;
  height: 54px;
  border-radius: 50%;
  color: white;
  font-size: 22px;
  font-weight: 700;
}
.preset-details {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 2px;
  font-size: 8px;
  line-height: 1.25;
}
.preset-details strong {
  font-size: 11px;
}
.preset-details span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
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
