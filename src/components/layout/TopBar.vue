<script setup lang="ts">
import { ref } from 'vue'
import {
  Mail,
  Monitor,
  Tablet,
  Smartphone,
  Eye,
  EyeOff,
  Undo2,
  Redo2,
  Save,
  Code2,
  FilePlus2,
  FolderOpen,
  LayoutTemplate,
  BookmarkPlus,
  Sun,
  Moon,
  Maximize,
  Minimize,
} from 'lucide-vue-next'
import { computed } from 'vue'
import { useEditor } from '@/core/useEditor'
import { useConfig } from '@/core/useConfig'
import { useActions } from '@/core/useActions'
import { useToast } from '@/composables/useToast'
import { vTooltip } from '@/directives/tooltip'
import { readDesignFile } from '@/utils/designIO'
import type { Device } from '@/types/schema'

const store = useEditor()
const config = useConfig()
const labels = config.labels.topbar
const actions = useActions()
const { notify } = useToast()
const fileInput = ref<HTMLInputElement | null>(null)

const emit = defineEmits<{ export: []; templates: [] }>()

const allDevices: { id: Device; icon: typeof Monitor; label: string }[] = [
  { id: 'desktop', icon: Monitor, label: labels.desktop },
  { id: 'tablet', icon: Tablet, label: labels.tablet },
  { id: 'mobile', icon: Smartphone, label: labels.mobile },
]
const devices = computed(() =>
  allDevices.filter((d) => config.devices.includes(d.id)),
)

// Action groups (separated by dividers). A divider renders only when the group
// it precedes AND some earlier group both have at least one visible action, so
// disabling a whole group never leaves an orphaned or doubled-up separator.
const hasView = computed(
  () => config.actions.undo || config.actions.preview || config.actions.theme,
)
const hasDesign = computed(
  () => config.actions.templates || config.actions.new || config.actions.import,
)
const hasSave = computed(
  () => config.actions.saveTemplate || config.actions.save || config.actions.export,
)
const sepBeforeDesign = computed(() => hasView.value && hasDesign.value)
const sepBeforeSave = computed(() => (hasView.value || hasDesign.value) && hasSave.value)
const sepBeforeFullscreen = computed(
  () => (hasView.value || hasDesign.value || hasSave.value) && config.actions.fullscreen,
)

function onNew() {
  if (confirm(labels.newConfirmation)) {
    store.resetDesign()
    notify(labels.newCreated, 'info')
  }
}

async function onImport(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  try {
    const design = await readDesignFile(file, labels)
    store.loadDesign(design)
    notify(labels.designLoaded)
  } catch (err) {
    notify(err instanceof Error ? err.message : labels.importFailed, 'error')
  } finally {
    if (fileInput.value) fileInput.value.value = ''
  }
}
</script>

<template>
  <header
    class="flex h-14 shrink-0 items-center justify-between border-b border-line bg-header px-4 text-header-fg"
  >
    <!-- Brand -->
    <slot name="brand">
      <div class="flex items-center gap-2">
        <Mail class="h-5 w-5" />
        <span class="text-sm font-semibold tracking-tight">{{ config.labels.brand }}</span>
      </div>
    </slot>

    <!-- Device toggles -->
    <div class="flex items-center gap-1 rounded-lg bg-ink/5 p-1">
      <button
        v-for="d in devices"
        :key="d.id"
        type="button"
        v-tooltip="d.label"
        class="flex h-8 w-8 items-center justify-center rounded-md transition"
        :class="
          store.device === d.id
            ? 'bg-brand text-on-accent shadow-sm'
            : 'text-faint hover:bg-ink/10 hover:text-header-fg'
        "
        @click="store.setDevice(d.id)"
      >
        <component :is="d.icon" class="h-4 w-4" />
      </button>
    </div>

    <!-- Actions. Each group is its own element; CSS draws a divider only
         *between* two visible groups, so hiding a whole group never leaves an
         orphaned separator. -->
    <div class="flex items-center gap-1.5">
      <!-- History + view toggles -->
      <div
        v-if="config.actions.undo || config.actions.preview || config.actions.theme"
        class="cvee-toolbar-group"
      >
        <template v-if="config.actions.undo">
          <button
            type="button"
            v-tooltip="config.labels.undo"
            class="flex h-8 w-8 items-center justify-center rounded-md text-faint transition hover:bg-ink/10 hover:text-header-fg disabled:opacity-40 disabled:hover:bg-transparent"
            :disabled="!store.canUndo"
            @click="store.undo()"
          >
            <Undo2 class="h-4 w-4" />
          </button>
          <button
            type="button"
            v-tooltip="config.labels.redo"
            class="flex h-8 w-8 items-center justify-center rounded-md text-faint transition hover:bg-ink/10 hover:text-header-fg disabled:opacity-40 disabled:hover:bg-transparent"
            :disabled="!store.canRedo"
            @click="store.redo()"
          >
            <Redo2 class="h-4 w-4" />
          </button>
        </template>
        <button
          v-if="config.actions.preview"
          type="button"
          v-tooltip="store.previewMode ? labels.exitPreview : config.labels.preview"
          class="flex h-8 w-8 items-center justify-center rounded-md transition"
          :class="
            store.previewMode
              ? 'bg-brand text-on-accent'
              : 'text-faint hover:bg-ink/10 hover:text-header-fg'
          "
          @click="store.togglePreview()"
        >
          <component :is="store.previewMode ? EyeOff : Eye" class="h-4 w-4" />
        </button>
        <button
          v-if="config.actions.theme"
          type="button"
          v-tooltip="store.isDark ? labels.lightMode : labels.darkMode"
          class="flex h-8 w-8 items-center justify-center rounded-md text-faint transition hover:bg-ink/10 hover:text-header-fg"
          @click="store.toggleDark()"
        >
          <component :is="store.isDark ? Sun : Moon" class="h-4 w-4" />
        </button>
      </div>

      <!-- Design ops -->
      <div
        v-if="config.actions.templates || config.actions.new || config.actions.import"
        class="cvee-toolbar-group"
      >
        <button
          v-if="config.actions.templates"
          type="button"
          v-tooltip="config.labels.templates"
          class="flex h-8 w-8 items-center justify-center rounded-md text-faint transition hover:bg-ink/10 hover:text-header-fg"
          @click="emit('templates')"
        >
          <LayoutTemplate class="h-4 w-4" />
        </button>
        <button
          v-if="config.actions.new"
          type="button"
          v-tooltip="config.labels.new"
          class="flex h-8 w-8 items-center justify-center rounded-md text-faint transition hover:bg-ink/10 hover:text-header-fg"
          @click="onNew"
        >
          <FilePlus2 class="h-4 w-4" />
        </button>
        <button
          v-if="config.actions.import"
          type="button"
          v-tooltip="config.labels.import"
          class="flex h-8 w-8 items-center justify-center rounded-md text-faint transition hover:bg-ink/10 hover:text-header-fg"
          @click="fileInput?.click()"
        >
          <FolderOpen class="h-4 w-4" />
        </button>
        <input
          ref="fileInput"
          type="file"
          accept="application/json,.json"
          style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0"
          @change="onImport"
        />
      </div>

      <!-- Persistence -->
      <div
        v-if="config.actions.saveTemplate || config.actions.save || config.actions.export"
        class="cvee-toolbar-group"
      >
        <button
          v-if="config.actions.saveTemplate"
          type="button"
          v-tooltip="config.labels.saveTemplate"
          class="flex h-8 w-8 items-center justify-center rounded-md text-faint transition hover:bg-ink/10 hover:text-header-fg"
          @click="actions.saveTemplate()"
        >
          <BookmarkPlus class="h-4 w-4" />
        </button>
        <button
          v-if="config.actions.save"
          type="button"
          v-tooltip="config.labeledActions ? '' : config.labels.save"
          class="flex items-center justify-center gap-1.5 rounded-md bg-primary font-semibold text-on-primary transition hover:opacity-90"
          :class="config.labeledActions ? 'px-3 py-1.5 text-xs' : 'h-8 w-8'"
          @click="actions.save()"
        >
          <Save class="h-4 w-4" />
          <span v-if="config.labeledActions">{{ config.labels.save }}</span>
        </button>
        <button
          v-if="config.actions.export"
          type="button"
          v-tooltip="config.labeledActions ? '' : config.labels.export"
          class="flex items-center justify-center gap-1.5 rounded-md bg-primary font-semibold text-on-primary transition hover:opacity-90"
          :class="config.labeledActions ? 'px-3 py-1.5 text-xs' : 'h-8 w-8'"
          @click="emit('export')"
        >
          <Code2 class="h-4 w-4" />
          <span v-if="config.labeledActions">{{ config.labels.export }}</span>
        </button>
      </div>

      <!-- Fullscreen -->
      <div v-if="config.actions.fullscreen" class="cvee-toolbar-group">
        <button
          type="button"
          v-tooltip:left="store.fullscreen ? labels.exitFullscreen : config.labels.fullscreen"
          class="flex h-8 w-8 items-center justify-center rounded-md transition"
          :class="
            store.fullscreen
              ? 'bg-brand text-on-accent'
              : 'text-faint hover:bg-ink/10 hover:text-header-fg'
          "
          @click="store.toggleFullscreen()"
        >
          <component :is="store.fullscreen ? Minimize : Maximize" class="h-4 w-4" />
        </button>
      </div>

      <!-- Host-injected actions -->
      <slot name="actions" />
    </div>
  </header>
</template>
