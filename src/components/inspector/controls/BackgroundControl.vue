<script setup lang="ts">
defineOptions({ inheritAttrs: false })
import type { BgImage } from '@/types/schema'
import { usePatch } from '@/composables/usePatch'
import { useConfig } from '@/core/useConfig'
import ImageControl from './ImageControl.vue'

const props = defineProps<{ modelValue: BgImage }>()
const emit = defineEmits<{ 'update:modelValue': [BgImage] }>()
const patch = usePatch(props, emit)
const labels = useConfig().labels.rightpane
</script>

<template>
  <div class="w-full space-y-2">
    <ImageControl
      :model-value="modelValue.url"
      @update:model-value="patch({ url: $event })"
    />
    <template v-if="modelValue.url">
      <div class="flex items-center justify-between gap-2">
        <span class="text-[11px] text-subtle">{{ labels.size }}</span>
        <select
          :value="modelValue.size"
          class="rounded-md border border-line bg-input px-2 py-1 text-xs outline-none focus:border-brand"
          @change="patch({ size: ($event.target as HTMLSelectElement).value as BgImage['size'] })"
        >
          <option value="cover">{{ labels.cover }}</option>
          <option value="contain">{{ labels.contain }}</option>
          <option value="auto">{{ labels.auto }}</option>
        </select>
      </div>
      <div class="flex items-center justify-between gap-2">
        <span class="text-[11px] text-subtle">{{ labels.repeat }}</span>
        <select
          :value="modelValue.repeat"
          class="rounded-md border border-line bg-input px-2 py-1 text-xs outline-none focus:border-brand"
          @change="patch({ repeat: ($event.target as HTMLSelectElement).value as BgImage['repeat'] })"
        >
          <option value="no-repeat">{{ labels.noRepeat }}</option>
          <option value="repeat">{{ labels.repeat }}</option>
          <option value="repeat-x">{{ labels.repeatX }}</option>
          <option value="repeat-y">{{ labels.repeatY }}</option>
        </select>
      </div>
    </template>
  </div>
</template>
