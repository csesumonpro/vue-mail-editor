import type { InterfaceLabels, ResolvedInterfaceLabels } from './config'

/** Default text for the remaining editor interface. */
export const interfaceLabelDefaults = {
  leftpane: {
    container: 'Container',
    close: 'Close',
    oneColumn: '1 Column',
    twoColumns: '2 Columns',
    threeColumns: '3 Columns',
    fourColumns: '4 Columns',
    addRow: 'Add {layout} row',
  },
  canvas: {
    emptyEmail: 'Empty email',
    emptyHint: 'Drag a block from the left to get started.',
    dropContent: 'Drop content here',
    dragToMove: 'Drag to move',
    moveUp: 'Move up',
    moveDown: 'Move down',
    duplicate: 'Duplicate',
    delete: 'Delete',
    settings: 'Settings',
    emailPreview: 'Email preview',
    headingPlaceholder: 'Heading',
    paragraphPlaceholder: 'Write something…',
    buttonPlaceholder: 'Button',
  },
  topbar: {
    desktop: 'Desktop',
    tablet: 'Tablet',
    mobile: 'Mobile',
    exitPreview: 'Exit preview',
    lightMode: 'Light mode',
    darkMode: 'Dark mode',
    exitFullscreen: 'Exit fullscreen',
    newConfirmation: 'Start a new design? Unsaved changes will be lost.',
    newCreated: 'New design created',
    designLoaded: 'Design loaded',
    importFailed: 'Import failed',
    readFailed: 'Could not read file',
    invalidDesign: 'Not a valid design file',
    invalidJson: 'Invalid JSON',
    unsupportedVersion: 'Unsupported design version {version} (expected {expected})',
    templateName: 'Template name',
  },
  metadata: {
    from: 'From',
    replyTo: 'Reply-To',
    subject: 'Subject',
    preview: 'Preview',
    fromPlaceholder: 'Acme <acme@example.com>',
    replyToPlaceholder: 'reply@example.com',
    subjectPlaceholder: 'Subject',
    previewPlaceholder: 'Inbox preview text',
  },
  dialogs: {
    chooseTemplate: 'Choose a template',
    templateLoaded: 'Loaded “{name}” template',
    exportHtml: 'Export HTML',
    showFallbackValues: 'Show fallback values',
    preview: 'Preview',
    code: 'Code',
    copy: 'Copy',
    download: 'Download',
    copied: 'HTML copied to clipboard',
    copyFailed: 'Copy failed',
    downloaded: 'HTML downloaded',
    close: 'Close',
  },
  variables: {
    templateVariables: 'Template variables',
    createVariable: 'Create Variable',
    createHeading: 'Create variable',
    deleted: 'This variable was deleted from the template.',
    invalidName: 'Use letters, numbers or underscores only (no dots or spaces).',
    duplicateName: 'A variable with this name already exists.',
    name: 'Name',
    namePlaceholder: 'YOUR_VARIABLE',
    type: 'Type',
    string: 'String',
    number: 'Number',
    fallbackValue: 'Fallback value',
    fallbackPlaceholder: 'Value that appears if the variable is empty',
    create: 'Create',
    cancel: 'Cancel',
    deleteVariable: 'Delete variable',
  },
  textEditor: {
    placeholder: 'Type here…',
    linkUrl: 'Link URL',
    insertVariable: 'Insert variable',
  },
} as const

function resolveGroup<T extends Record<string, string>>(
  defaults: T,
  overrides?: { [K in keyof T]?: string },
): { [K in keyof T]: string } {
  const resolved: { [K in keyof T]: string } = { ...defaults }
  for (const key of Object.keys(defaults) as (keyof T)[]) {
    resolved[key] = overrides?.[key] ?? defaults[key]
  }
  return resolved
}

export function resolveInterfaceLabels(labels?: InterfaceLabels): ResolvedInterfaceLabels {
  return {
    leftpane: resolveGroup(interfaceLabelDefaults.leftpane, labels?.leftpane),
    canvas: resolveGroup(interfaceLabelDefaults.canvas, labels?.canvas),
    topbar: resolveGroup(interfaceLabelDefaults.topbar, labels?.topbar),
    metadata: resolveGroup(interfaceLabelDefaults.metadata, labels?.metadata),
    dialogs: resolveGroup(interfaceLabelDefaults.dialogs, labels?.dialogs),
    variables: resolveGroup(interfaceLabelDefaults.variables, labels?.variables),
    textEditor: resolveGroup(interfaceLabelDefaults.textEditor, labels?.textEditor),
  }
}
