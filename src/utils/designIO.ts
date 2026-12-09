import type { Design } from '@/types/schema'
import { SCHEMA_VERSION } from '@/types/schema'
import { interfaceLabelDefaults } from '@/api/interfaceLabels'
import type { ResolvedInterfaceLabels } from '@/api/config'

/** Download a blob as `filename` (create → click → revoke). */
function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

/** Trigger a download of the design as a pretty-printed JSON file. */
export function downloadDesign(design: Design, filename = 'email-design.json') {
  triggerDownload(
    new Blob([JSON.stringify(design, null, 2)], { type: 'application/json' }),
    filename,
  )
}

/** Trigger a download of arbitrary text (used for HTML export). */
export function downloadText(text: string, filename: string, mime = 'text/plain') {
  triggerDownload(new Blob([text], { type: mime }), filename)
}

/** Parse and validate a design JSON file chosen by the user. */
export function readDesignFile(
  file: File,
  labels: ResolvedInterfaceLabels['topbar'] = interfaceLabelDefaults.topbar,
): Promise<Design> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error(labels.readFailed))
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result)) as Design
        if (!data || typeof data !== 'object' || !data.body) {
          throw new Error(labels.invalidDesign)
        }
        if (data.schemaVersion !== SCHEMA_VERSION) {
          throw new Error(
            labels.unsupportedVersion
              .replace('{version}', String(data.schemaVersion))
              .replace('{expected}', String(SCHEMA_VERSION)),
          )
        }
        resolve(data)
      } catch (e) {
        if (e instanceof SyntaxError) {
          reject(new Error(`${labels.invalidJson}: ${e.message}`, { cause: e }))
        } else {
          reject(e instanceof Error ? e : new Error(labels.invalidJson))
        }
      }
    }
    reader.readAsText(file)
  })
}
