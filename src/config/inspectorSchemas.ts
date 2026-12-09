import {
  Settings,
  Palette,
  Move,
  SquareDashed,
  Image as ImageIcon,
  Type,
  Smartphone,
} from 'lucide-vue-next'
import type { ContentType } from '@/types/schema'
import type { AccordionGroup, InspectorSchema, SelectOption } from '@/config/inspector'
import type { ResolvedConfig } from '@/api/config'
import { FONT_WEIGHTS } from '@/config/fonts'

export function createInspectorSchemas(config: ResolvedConfig) {
  const weightOptions: SelectOption[] = [
    { ...FONT_WEIGHTS[0], label: config.labels.rightpane.light },
    { ...FONT_WEIGHTS[1], label: config.labels.rightpane.normal },
    { ...FONT_WEIGHTS[2], label: config.labels.rightpane.medium },
    { ...FONT_WEIGHTS[3], label: config.labels.rightpane.semiBold },
    { ...FONT_WEIGHTS[4], label: config.labels.rightpane.bold },
  ]
  const levelOptions: SelectOption[] = [
    { label: config.labels.rightpane.h1, value: 'h1' },
    { label: config.labels.rightpane.h2, value: 'h2' },
    { label: config.labels.rightpane.h3, value: 'h3' },
    { label: config.labels.rightpane.h4, value: 'h4' },
  ]
  const targetOptions: SelectOption[] = [
    { label: config.labels.rightpane.newTab, value: '_blank' },
    { label: config.labels.rightpane.sameTab, value: '_self' },
  ]
  const lineStyleOptions: SelectOption[] = [
    { label: config.labels.rightpane.solid, value: 'solid' },
    { label: config.labels.rightpane.dashed, value: 'dashed' },
    { label: config.labels.rightpane.dotted, value: 'dotted' },
  ]
  const vAlignOptions: SelectOption[] = [
    { label: config.labels.rightpane.top, value: 'top' },
    { label: config.labels.rightpane.middle, value: 'middle' },
    { label: config.labels.rightpane.bottom, value: 'bottom' },
  ]

  /* ------------------------------------------------------------------ */
  /* Structure inspectors                                               */
  /* ------------------------------------------------------------------ */

  const bodyInspector: InspectorSchema = [
    {
      title: config.labels.rightpane.general,
      icon: Settings,
      controls: [
        { type: 'number', key: 'contentWidth', label: config.labels.rightpane.contentWidth, unit: 'px', min: 320, max: 900 },
        { type: 'font', key: 'fontFamily', label: config.labels.rightpane.font },
        { type: 'color', key: 'textColor', label: config.labels.rightpane.textColor },
        {
          type: 'select',
          key: 'direction',
          label: config.labels.rightpane.direction,
          options: [
            { label: config.labels.rightpane.ltr, value: 'ltr' },
            { label: config.labels.rightpane.rtl, value: 'rtl' },
          ],
        },
      ],
    },
    {
      title: config.labels.rightpane.background,
      icon: Palette,
      controls: [
        { type: 'color', key: 'backgroundColor', label: config.labels.rightpane.pageColor },
        { type: 'color', key: 'contentBackground', label: config.labels.rightpane.emailColor },
        { type: 'background', key: 'backgroundImage', label: config.labels.rightpane.backgroundImage },
      ],
    },
    {
      title: config.labels.rightpane.links,
      icon: Type,
      controls: [{ type: 'color', key: 'linkColor', label: config.labels.rightpane.linkColor }],
    },
    {
      title: config.labels.rightpane.spacing,
      icon: Move,
      controls: [{ type: 'spacing', key: 'padding', label: config.labels.rightpane.padding }],
    },
  ]

  const rowInspector: InspectorSchema = [
    {
      title: config.labels.rightpane.background,
      icon: Palette,
      controls: [
        { type: 'color', key: 'backgroundColor', label: config.labels.rightpane.rowColor },
        { type: 'color', key: 'columnsBackground', label: config.labels.rightpane.columnsColor },
        { type: 'background', key: 'backgroundImage', label: config.labels.rightpane.backgroundImage },
      ],
    },
    {
      title: config.labels.rightpane.layout,
      icon: Move,
      controls: [
        { type: 'spacing', key: 'padding', label: config.labels.rightpane.padding },
        { type: 'select', key: 'verticalAlign', label: config.labels.rightpane.align, options: vAlignOptions },
        { type: 'toggle', key: 'fullWidth', label: config.labels.rightpane.fullWidth },
      ],
    },
    {
      title: config.labels.rightpane.border,
      icon: SquareDashed,
      controls: [
        { type: 'border', key: 'border', label: config.labels.rightpane.border },
        { type: 'number', key: 'borderRadius', label: config.labels.rightpane.radius, unit: 'px', min: 0 },
      ],
    },
    {
      title: config.labels.rightpane.responsive,
      icon: Smartphone,
      controls: [
        { type: 'toggle', key: 'stackOnMobile', label: config.labels.rightpane.stackOnMobile },
        { type: 'toggle', key: 'hideOn.mobile', label: config.labels.rightpane.hideOnMobile },
        { type: 'toggle', key: 'hideOn.desktop', label: config.labels.rightpane.hideOnDesktop },
      ],
    },
  ]

  const columnInspector: InspectorSchema = [
    {
      title: config.labels.rightpane.background,
      icon: Palette,
      controls: [{ type: 'color', key: 'backgroundColor', label: config.labels.rightpane.color }],
    },
    {
      title: config.labels.rightpane.layout,
      icon: Move,
      controls: [
        { type: 'spacing', key: 'padding', label: config.labels.rightpane.padding },
        { type: 'select', key: 'verticalAlign', label: config.labels.rightpane.align, options: vAlignOptions },
      ],
    },
    {
      title: config.labels.rightpane.border,
      icon: SquareDashed,
      controls: [
        { type: 'border', key: 'border', label: config.labels.rightpane.border },
        { type: 'number', key: 'borderRadius', label: config.labels.rightpane.radius, unit: 'px', min: 0 },
      ],
    },
  ]

  /* ------------------------------------------------------------------ */
  /* Block inspectors                                                   */
  /* ------------------------------------------------------------------ */

  const spacingGroup = (key = 'padding'): AccordionGroup => ({
    title: config.labels.rightpane.spacing,
    icon: Move,
    controls: [{ type: 'spacing', key, label: config.labels.rightpane.padding }],
  })

  const blockInspectors: Record<ContentType, InspectorSchema> = {
    heading: [
      {
        title: config.labels.rightpane.content,
        icon: Type,
        controls: [
          { type: 'textarea', key: 'text', label: config.labels.rightpane.text },
          { type: 'select', key: 'level', label: config.labels.rightpane.tag, options: levelOptions },
          { type: 'link', key: 'href', label: config.labels.rightpane.link },
        ],
      },
      {
        title: config.labels.rightpane.style,
        icon: Palette,
        controls: [
          { type: 'font', key: 'fontFamily', label: config.labels.rightpane.font },
          { type: 'number', key: 'fontSize', label: config.labels.rightpane.size, unit: 'px', min: 8, max: 80 },
          { type: 'select', key: 'fontWeight', label: config.labels.rightpane.weight, options: weightOptions },
          { type: 'color', key: 'color', label: config.labels.rightpane.color },
          { type: 'align', key: 'align', label: config.labels.rightpane.align },
          { type: 'number', key: 'lineHeight', label: config.labels.rightpane.lineHeight, step: 0.1, min: 0.8, max: 3 },
          { type: 'number', key: 'letterSpacing', label: config.labels.rightpane.letterSpacing, unit: 'px' },
        ],
      },
      spacingGroup(),
    ],
    paragraph: [
      {
        title: config.labels.rightpane.content,
        icon: Type,
        controls: [{ type: 'textarea', key: 'text', label: config.labels.rightpane.text }],
      },
      {
        title: config.labels.rightpane.style,
        icon: Palette,
        controls: [
          { type: 'font', key: 'fontFamily', label: config.labels.rightpane.font },
          { type: 'number', key: 'fontSize', label: config.labels.rightpane.size, unit: 'px', min: 8, max: 48 },
          { type: 'color', key: 'color', label: config.labels.rightpane.color },
          { type: 'align', key: 'align', label: config.labels.rightpane.align },
          { type: 'number', key: 'lineHeight', label: config.labels.rightpane.lineHeight, step: 0.1, min: 0.8, max: 3 },
        ],
      },
      spacingGroup(),
    ],
    button: [
      {
        title: config.labels.rightpane.content,
        icon: Type,
        controls: [
          { type: 'text', key: 'text', label: config.labels.rightpane.label },
          { type: 'link', key: 'href', label: config.labels.rightpane.link },
          { type: 'select', key: 'target', label: config.labels.rightpane.target, options: targetOptions },
        ],
      },
      {
        title: config.labels.rightpane.style,
        icon: Palette,
        controls: [
          { type: 'color', key: 'backgroundColor', label: config.labels.rightpane.background },
          { type: 'color', key: 'color', label: config.labels.rightpane.textColor },
          { type: 'font', key: 'fontFamily', label: config.labels.rightpane.font },
          { type: 'number', key: 'fontSize', label: config.labels.rightpane.size, unit: 'px', min: 8, max: 32 },
          { type: 'select', key: 'fontWeight', label: config.labels.rightpane.weight, options: weightOptions },
          { type: 'number', key: 'borderRadius', label: config.labels.rightpane.radius, unit: 'px', min: 0 },
          { type: 'border', key: 'border', label: config.labels.rightpane.border },
          { type: 'align', key: 'align', label: config.labels.rightpane.align },
          { type: 'toggle', key: 'fullWidth', label: config.labels.rightpane.fullWidth },
        ],
      },
      {
        title: config.labels.rightpane.spacing,
        icon: Move,
        controls: [
          { type: 'spacing', key: 'innerPadding', label: config.labels.rightpane.innerPadding },
          { type: 'spacing', key: 'containerPadding', label: config.labels.rightpane.containerPadding },
        ],
      },
    ],
    image: [
      {
        title: config.labels.rightpane.content,
        icon: ImageIcon,
        controls: [
          { type: 'image', key: 'src', label: config.labels.rightpane.image },
          { type: 'text', key: 'alt', label: config.labels.rightpane.altText },
          { type: 'link', key: 'href', label: config.labels.rightpane.link },
        ],
      },
      {
        title: config.labels.rightpane.style,
        icon: Palette,
        controls: [
          { type: 'toggle', key: 'autoWidth', label: config.labels.rightpane.fullWidth },
          { type: 'number', key: 'width', label: config.labels.rightpane.width, unit: 'px', min: 20, showIf: (v) => !v.autoWidth },
          { type: 'toggle', key: 'autoHeight', label: config.labels.rightpane.autoHeight },
          { type: 'number', key: 'height', label: config.labels.rightpane.height, unit: 'px', min: 20, showIf: (v) => v.autoHeight === false },
          { type: 'align', key: 'align', label: config.labels.rightpane.align },
          { type: 'number', key: 'borderRadius', label: config.labels.rightpane.radius, unit: 'px', min: 0 },
        ],
      },
      spacingGroup(),
    ],
    divider: [
      {
        title: config.labels.rightpane.style,
        icon: Palette,
        controls: [
          { type: 'color', key: 'color', label: config.labels.rightpane.color },
          { type: 'number', key: 'thickness', label: config.labels.rightpane.thickness, unit: 'px', min: 1, max: 20 },
          { type: 'slider', key: 'width', label: config.labels.rightpane.width, unit: '%', min: 10, max: 100 },
          { type: 'select', key: 'style', label: config.labels.rightpane.style, options: lineStyleOptions },
          { type: 'align', key: 'align', label: config.labels.rightpane.align },
        ],
      },
      spacingGroup(),
    ],
    spacer: [
      {
        title: config.labels.rightpane.style,
        icon: Move,
        controls: [{ type: 'slider', key: 'height', label: config.labels.rightpane.height, unit: 'px', min: 4, max: 200 }],
      },
    ],
    social: [
      {
        title: config.labels.rightpane.icons,
        icon: Type,
        controls: [{ type: 'list', key: 'icons', itemKind: 'social' }],
      },
      {
        title: config.labels.rightpane.style,
        icon: Palette,
        controls: [
          {
            type: 'select',
            key: 'iconStyle',
            label: config.labels.rightpane.shape,
            options: [
              { label: config.labels.rightpane.circle, value: 'rounded' },
              { label: config.labels.rightpane.square, value: 'color' },
            ],
          },
          { type: 'number', key: 'size', label: config.labels.rightpane.size, unit: 'px', min: 16, max: 64 },
          { type: 'number', key: 'spacing', label: config.labels.rightpane.spacing, unit: 'px', min: 0, max: 40 },
          { type: 'align', key: 'align', label: config.labels.rightpane.align },
        ],
      },
      spacingGroup(),
    ],
    menu: [
      {
        title: config.labels.rightpane.items,
        icon: Type,
        controls: [
          { type: 'list', key: 'items', itemKind: 'menu' },
          {
            type: 'select',
            key: 'layout',
            label: config.labels.rightpane.layout,
            options: [
              { label: config.labels.rightpane.horizontal, value: 'horizontal' },
              { label: config.labels.rightpane.vertical, value: 'vertical' },
            ],
          },
          { type: 'text', key: 'separator', label: config.labels.rightpane.separator },
        ],
      },
      {
        title: config.labels.rightpane.style,
        icon: Palette,
        controls: [
          { type: 'font', key: 'fontFamily', label: config.labels.rightpane.font },
          { type: 'number', key: 'fontSize', label: config.labels.rightpane.size, unit: 'px', min: 8, max: 32 },
          { type: 'color', key: 'color', label: config.labels.rightpane.color },
          { type: 'number', key: 'spacing', label: config.labels.rightpane.spacing, unit: 'px', min: 0, max: 48 },
          { type: 'align', key: 'align', label: config.labels.rightpane.align },
        ],
      },
      spacingGroup(),
    ],
    html: [
      {
        title: config.labels.rightpane.content,
        icon: Type,
        controls: [{ type: 'textarea', key: 'html', label: config.labels.rightpane.html }],
      },
    ],
  }

  return { bodyInspector, rowInspector, columnInspector, blockInspectors }
}
