import type { Device, DesignVariable, MenuItem } from "@/types/schema";
import type { TemplateDef } from "@/config/templates";
import type { VariableSyntax } from "@/utils/variableToken";
import { deepClone } from "@/utils/clone";
import { resolveInterfaceLabels } from "./interfaceLabels";

export type { TemplateDef };
export type { VariableSyntax };

/** Which top-bar actions are shown. */
export interface EditorActions {
  undo?: boolean;
  preview?: boolean;
  theme?: boolean;
  fullscreen?: boolean;
  templates?: boolean;
  new?: boolean;
  import?: boolean;
  save?: boolean;
  saveTemplate?: boolean;
  export?: boolean;
}

/**
 * Preview/canvas width in px for each device toggle. Any omitted device keeps
 * its default (`tablet` 600, `mobile` 375). `desktop` defaults to the design's
 * own content width when left unset.
 */
export interface DeviceWidths {
  desktop?: number;
  tablet?: number;
  mobile?: number;
}

/** Which fields the email metadata header shows (subject, from, reply-to, preview). */
export interface MetaFields {
  from?: boolean;
  replyTo?: boolean;
  subject?: boolean;
  preview?: boolean;
}

/** Labels for the left pane controls in the editor. */
export interface LeftPane {
  container?: string;
  close?: string;
  oneColumn?: string;
  twoColumns?: string;
  threeColumns?: string;
  fourColumns?: string;
  addRow?: string;
}

/** Labels for the canvas area in the editor. */
export interface CanvasLabels {
  emptyEmail?: string;
  emptyHint?: string;
  dropContent?: string;
  dragToMove?: string;
  moveUp?: string;
  moveDown?: string;
  duplicate?: string;
  delete?: string;
  settings?: string;
  emailPreview?: string;
  headingPlaceholder?: string;
  paragraphPlaceholder?: string;
  buttonPlaceholder?: string;
}

/** Labels for the top bar in the editor. */
export interface TopBarLabels {
  desktop?: string;
  tablet?: string;
  mobile?: string;
  exitPreview?: string;
  lightMode?: string;
  darkMode?: string;
  exitFullscreen?: string;
  newConfirmation?: string;
  newCreated?: string;
  designLoaded?: string;
  importFailed?: string;
  readFailed?: string;
  invalidDesign?: string;
  invalidJson?: string;
  unsupportedVersion?: string;
  templateName?: string;
}

/** Labels for the metadata section in the editor. */
export interface MetadataLabels {
  from?: string;
  replyTo?: string;
  subject?: string;
  preview?: string;
  fromPlaceholder?: string;
  replyToPlaceholder?: string;
  subjectPlaceholder?: string;
  previewPlaceholder?: string;
}

/** Labels for the dialog boxes in the editor. */
export interface DialogLabels {
  chooseTemplate?: string;
  templateLoaded?: string;
  exportHtml?: string;
  showFallbackValues?: string;
  preview?: string;
  code?: string;
  copy?: string;
  download?: string;
  copied?: string;
  copyFailed?: string;
  downloaded?: string;
  close?: string;
}

/** Labels for the variable management section in the editor. */
export interface VariableLabels {
  templateVariables?: string;
  createVariable?: string;
  createHeading?: string;
  deleted?: string;
  invalidName?: string;
  duplicateName?: string;
  name?: string;
  namePlaceholder?: string;
  type?: string;
  string?: string;
  number?: string;
  fallbackValue?: string;
  fallbackPlaceholder?: string;
  create?: string;
  cancel?: string;
  deleteVariable?: string;
}

/** Labels for the text editor in the editor. */
export interface TextEditorLabels {
  placeholder?: string;
  linkUrl?: string;
  insertVariable?: string;
}

/** Labels for the right pane in the editor. */
export interface RightPaneLabels {
  body?: string;
  row?: string;
  column?: string;
  settings?: string;
  settingsTitle?: string;
  duplicate?: string;
  delete?: string;
  deleteContainer?: string;
  close?: string;
  selectionPath?: string;
  noEditableProperties?: string;
  unknownControl?: string;
  general?: string;
  content?: string;
  style?: string;
  background?: string;
  links?: string;
  spacing?: string;
  layout?: string;
  border?: string;
  responsive?: string;
  icons?: string;
  items?: string;
  contentWidth?: string;
  font?: string;
  textColor?: string;
  direction?: string;
  pageColor?: string;
  emailColor?: string;
  backgroundImage?: string;
  linkColor?: string;
  padding?: string;
  rowColor?: string;
  columnsColor?: string;
  align?: string;
  fullWidth?: string;
  radius?: string;
  stackOnMobile?: string;
  hideOnMobile?: string;
  hideOnDesktop?: string;
  color?: string;
  text?: string;
  tag?: string;
  link?: string;
  size?: string;
  weight?: string;
  lineHeight?: string;
  letterSpacing?: string;
  label?: string;
  target?: string;
  innerPadding?: string;
  containerPadding?: string;
  image?: string;
  altText?: string;
  width?: string;
  autoHeight?: string;
  height?: string;
  thickness?: string;
  shape?: string;
  separator?: string;
  html?: string;
  h1?: string;
  h2?: string;
  h3?: string;
  h4?: string;
  ltr?: string;
  rtl?: string;
  newTab?: string;
  sameTab?: string;
  solid?: string;
  dashed?: string;
  dotted?: string;
  top?: string;
  middle?: string;
  bottom?: string;
  light?: string;
  normal?: string;
  medium?: string;
  semiBold?: string;
  bold?: string;
  circle?: string;
  square?: string;
  horizontal?: string;
  vertical?: string;
  noImage?: string;
  imageUrl?: string;
  uploading?: string;
  uploadImage?: string;
  cover?: string;
  contain?: string;
  auto?: string;
  repeat?: string;
  noRepeat?: string;
  repeatX?: string;
  repeatY?: string;
  custom?: string;
  profileUrl?: string;
  customIconRequired?: string;
  customIconOptional?: string;
  url?: string;
  addItem?: string;
  transparent?: string;
  transparentPlaceholder?: string;
  topAbbreviation?: string;
  rightAbbreviation?: string;
  bottomAbbreviation?: string;
  leftAbbreviation?: string;
  linkSides?: string;
  unlinkSides?: string;
}

/** Text/tooltip labels for built-in actions and content blocks. */
export interface EditorLabels {
  leftpane?: LeftPane;
  canvas?: CanvasLabels;
  topbar?: TopBarLabels;
  metadata?: MetadataLabels;
  dialogs?: DialogLabels;
  variables?: VariableLabels;
  textEditor?: TextEditorLabels;
  brand?: string;
  save?: string;
  export?: string;
  saveTemplate?: string;
  undo?: string;
  redo?: string;
  preview?: string;
  fullscreen?: string;
  templates?: string;
  new?: string;
  import?: string;
  /** Override display names for built-in or custom blocks by type. */
  blocks?: { type: string; label: string }[];
  /** Override text in the properties pane. */
  rightpane?: RightPaneLabels;
}

/** Initial content for built-in blocks, separate from interface labels. */
export interface BlockContentDefaults {
  heading?: string;
  paragraph?: string;
  button?: string;
  imageUrl?: string;
  menu?: MenuItem[];
  menuItem?: string;
  html?: string;
}

export interface EditorConfig {
  /** Default email content width for new designs. */
  contentWidth?: number;
  /** Which device toggles to show. */
  devices?: Device[];
  /** Override the preview/canvas width (px) for each device toggle. */
  deviceWidths?: DeviceWidths;
  /** Show/hide built-in actions. */
  actions?: EditorActions;
  /** Rename action and block labels/tooltips. */
  labels?: EditorLabels;
  /** Override the initial content of built-in blocks. */
  blockContent?: BlockContentDefaults;
  /**
   * Show text labels on the primary Save/Export buttons. Off by default — they
   * render icon-only (with the label as a tooltip). Set `true` for labeled
   * buttons.
   */
  labeledActions?: boolean;
  /** Starter templates (replaces the built-ins). */
  templates?: TemplateDef[];
  /** Autosave debounce in ms (local storage mode). */
  autosaveMs?: number;
  /** Predefined template variables (seeded into new/empty designs). */
  variables?: DesignVariable[];
  /**
   * Lock the variable registry to what the host provides: end users can insert
   * variables and edit each one's fallback value, but cannot create or delete
   * variables. Pair with `variables`. Off by default.
   */
  lockVariables?: boolean;
  /**
   * Merge-token delimiter for template variables. `'triple'` → `{{{name}}}`
   * (default), `'double'` → `{{name}}`. Match your templating engine / ESP.
   * Affects both the chips shown in the editor and the exported HTML tokens.
   */
  variableSyntax?: VariableSyntax;
  /**
   * Email metadata header (subject / from / reply-to / preview text) above the
   * canvas. Off by default — `true` shows all fields, or pass an object to pick
   * fields. For a fully custom header (e.g. a domain-validated From), use the
   * `#meta` slot instead.
   */
  meta?: boolean | MetaFields;
}

/** Labels for the main interface sections in the editor. */
export type InterfaceLabels = Pick<
  EditorLabels,
  | "leftpane"
  | "rightpane"
  | "canvas"
  | "topbar"
  | "metadata"
  | "dialogs"
  | "variables"
  | "textEditor"
>;
export type ResolvedInterfaceLabels = {
  [K in keyof InterfaceLabels]-?: Required<NonNullable<InterfaceLabels[K]>>;
};
export type ResolvedRightPaneLabels = Required<RightPaneLabels>;

export interface ResolvedConfig {
  contentWidth?: number;
  devices: Device[];
  deviceWidths: { desktop?: number; tablet: number; mobile: number };
  actions: Required<EditorActions>;
  labels: Omit<Required<EditorLabels>, keyof InterfaceLabels> &
    ResolvedInterfaceLabels;
  blockContent: BlockContentDefaults;
  templates?: TemplateDef[];
  autosaveMs: number;
  variables: DesignVariable[];
  lockVariables: boolean;
  meta: Required<MetaFields>;
  labeledActions: boolean;
  variableSyntax: VariableSyntax;
}

export function resolveConfig(c?: EditorConfig): ResolvedConfig {
  return {
    contentWidth: c?.contentWidth,
    devices: c?.devices ?? ["desktop", "tablet", "mobile"],
    deviceWidths: {
      desktop: c?.deviceWidths?.desktop,
      tablet: c?.deviceWidths?.tablet ?? 600,
      mobile: c?.deviceWidths?.mobile ?? 375,
    },
    actions: {
      undo: c?.actions?.undo ?? true,
      preview: c?.actions?.preview ?? true,
      theme: c?.actions?.theme ?? true,
      fullscreen: c?.actions?.fullscreen ?? true,
      templates: c?.actions?.templates ?? true,
      new: c?.actions?.new ?? true,
      import: c?.actions?.import ?? true,
      save: c?.actions?.save ?? true,
      saveTemplate: c?.actions?.saveTemplate ?? false,
      export: c?.actions?.export ?? true,
    },
    labels: {
      brand: c?.labels?.brand ?? "Vue Email Editor",
      save: c?.labels?.save ?? "Save Design",
      export: c?.labels?.export ?? "Export HTML",
      saveTemplate: c?.labels?.saveTemplate ?? "Save as template",
      undo: c?.labels?.undo ?? "Undo",
      redo: c?.labels?.redo ?? "Redo",
      preview: c?.labels?.preview ?? "Preview",
      fullscreen: c?.labels?.fullscreen ?? "Fullscreen",
      templates: c?.labels?.templates ?? "Templates",
      new: c?.labels?.new ?? "New design",
      import: c?.labels?.import ?? "Import design JSON",
      blocks: c?.labels?.blocks ?? [],
      ...resolveInterfaceLabels(c?.labels),
    },
    blockContent: c?.blockContent ? deepClone(c.blockContent) : {},
    templates: c?.templates,
    autosaveMs: c?.autosaveMs ?? 800,
    variables: c?.variables ?? [],
    lockVariables: c?.lockVariables ?? false,
    meta: resolveMeta(c?.meta),
    labeledActions: c?.labeledActions ?? false,
    variableSyntax: c?.variableSyntax ?? "triple",
  };
}

/** Resolve the metadata-header config to a concrete per-field flag set. */
function resolveMeta(m: EditorConfig["meta"]): Required<MetaFields> {
  // Off by default — opt in with `meta: true` / a field object, or use the
  // `#meta` slot for a fully custom header.
  if (!m)
    return { from: false, replyTo: false, subject: false, preview: false };
  if (m === true)
    return { from: true, replyTo: true, subject: true, preview: true };
  return {
    from: m.from ?? true,
    replyTo: m.replyTo ?? true,
    subject: m.subject ?? true,
    preview: m.preview ?? true,
  };
}
