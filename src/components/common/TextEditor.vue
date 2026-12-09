<script setup lang="ts">
import { computed, provide } from 'vue'
import RichTextEditor from './RichTextEditor.vue'
import { CONFIG_KEY, VARIABLES_KEY } from '@/core/keys'
import { resolveConfig, type EditorConfig } from '@/api/config'
import { useConfig } from '@/core/useConfig'
import { createVariablesController } from '@/composables/useVariables'
import type { DesignVariable } from '@/types/schema'
import type { RteToolbarItem } from '@/api/toolbar'

/**
 * Standalone rich-text editor — the same engine the email editor uses, usable
 * on its own (no `<EmailEditor>` required, no extra dependency). Supports a
 * fixed or bubble toolbar and, opt-in, the `{{` template-variable system.
 */
const props = withDefaults(
  defineProps<{
    modelValue?: string
    /** Toolbar style: persistent bar, selection bubble, or none. */
    toolbar?: 'fixed' | 'bubble' | false
    lists?: boolean
    /**
     * Restrict the toolbar to specific buttons, e.g. `['variable']` for just the
     * variable inserter. Omit to show the default set. Overrides `lists`.
     */
    toolbarItems?: RteToolbarItem[]
    placeholder?: string
    editable?: boolean
    /**
     * Opt-in template variables. Provide an array (even `[]`) to enable the
     * `{{` autocomplete; use with `v-model:variables` to persist the registry.
     */
    variables?: DesignVariable[]
    /**
     * Lock the registry: users can insert variables and edit fallback values,
     * but cannot create or delete them. Off by default.
     */
    lockVariables?: boolean
    /** Optional editor configuration, including interface labels. */
    config?: EditorConfig
  }>(),
  {
    modelValue: '',
    toolbar: 'fixed',
    lists: true,
    editable: true,
  },
)
const emit = defineEmits<{
  'update:modelValue': [string]
  'update:variables': [DesignVariable[]]
}>()

const enableVariables = computed(() => props.variables !== undefined)
const inheritedConfig = useConfig()
const config = props.config ? resolveConfig(props.config) : inheritedConfig
if (props.config) provide(CONFIG_KEY, config)

// Back the shared variable controller with the `variables` prop.
provide(
  VARIABLES_KEY,
  createVariablesController(
    computed(() => props.variables ?? []),
    (next) => emit('update:variables', next),
    props.lockVariables ?? false,
  ),
)
</script>

<template>
  <div class="vue-email-editor cvee-text-editor overflow-hidden rounded-md border border-line bg-surface">
    <RichTextEditor
      :model-value="modelValue"
      :editable="editable"
      :lists="lists"
      :toolbar-items="toolbarItems"
      :toolbar="toolbar"
      :placeholder="placeholder ?? config.labels.textEditor.placeholder"
      :enable-variables="enableVariables"
      @update:model-value="emit('update:modelValue', $event)"
    />
  </div>
</template>
