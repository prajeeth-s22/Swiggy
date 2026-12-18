import { sanitizeCsvCell } from '@/lib/utils'
import type { SurveyResponse } from '@/types'

const CSV_HEADERS = [
  'id',
  'submittedAt',
  'source',
  'academicYear',
  'livingType',
  'orderingFrequency',
  'avgOrderBudget',
  'groupOrderingHabit',
  'mainProblems',
  'deliveryFeeSensitivity',
  'movConcern',
  'whatsappCoordination',
  'sharedCartInterest',
  'groupRewardInterest',
  'preferredDropZone',
  'desiredFeatures',
  'openFeedback',
] as const

export function exportSurveyToCsv(responses: SurveyResponse[]): string {
  const rows = [CSV_HEADERS.join(',')]
  for (const r of responses) {
    const line = [
      r.id,
      r.submittedAt,
      r.source,
      r.academicYear,
      r.livingType,
      r.orderingFrequency,
      r.avgOrderBudget,
      r.groupOrderingHabit,
      r.mainProblems.join('; '),
      r.deliveryFeeSensitivity,
      r.movConcern,
      r.whatsappCoordination,
      r.sharedCartInterest,
      r.groupRewardInterest,
      r.preferredDropZone,
      r.desiredFeatures.join('; '),
      r.openFeedback,
    ].map(sanitizeCsvCell)
    rows.push(line.join(','))
  }
  return rows.join('\n')
}

function parseCsvLine(line: string): string[] {
  const cells: string[] = []
  let current = ''
  let inQuotes = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
    } else if (ch === ',' && !inQuotes) {
      cells.push(current.trim())
      current = ''
    } else {
      current += ch
    }
  }
  cells.push(current.trim())
  return cells
}

const VALID_SCALE = (v: string): 1 | 2 | 3 | 4 | 5 => {
  const n = Number(v)
  if (n >= 1 && n <= 5) return Math.round(n) as 1 | 2 | 3 | 4 | 5
  return 3
}

export function importSurveyFromCsv(csvText: string): {
  imported: SurveyResponse[]
  errors: string[]
} {
  const lines = csvText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)

  if (lines.length < 2) {
    return { imported: [], errors: ['CSV file must contain a header row and at least one response row.'] }
  }

  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase())
  const idx = (name: string) => headers.indexOf(name.toLowerCase())

  const imported: SurveyResponse[] = []
  const errors: string[] = []

  for (let i = 1; i < lines.length; i++) {
    try {
      const cols = parseCsvLine(lines[i])
      const get = (name: string, fallback = '') => {
        const colIdx = idx(name)
        return colIdx >= 0 && cols[colIdx] !== undefined ? cols[colIdx] : fallback
      }

      const rawSource = get('source', 'actual').toLowerCase()
      const source: 'demo' | 'actual' = rawSource === 'demo' ? 'demo' : 'actual'

      const livingRaw = get('livingType', 'Hosteller')
      const livingType: 'Hosteller' | 'Day Scholar' = livingRaw.toLowerCase().includes('day')
        ? 'Day Scholar'
        : 'Hosteller'

      imported.push({
        id: get('id', `imp-${Date.now()}-${i}`),
        submittedAt: get('submittedAt', new Date().toISOString()),
        source,
        academicYear: (get('academicYear', '3rd Year') as SurveyResponse['academicYear']) || '3rd Year',
        livingType,
        orderingFrequency: (get('orderingFrequency', '1–2x / week') as SurveyResponse['orderingFrequency']) || '1–2x / week',
        avgOrderBudget: (get('avgOrderBudget', '₹120–₹200') as SurveyResponse['avgOrderBudget']) || '₹120–₹200',
        groupOrderingHabit: (get('groupOrderingHabit', 'Often') as SurveyResponse['groupOrderingHabit']) || 'Often',
        mainProblems: get('mainProblems', '')
          .split(';')
          .map((s) => s.trim())
          .filter(Boolean),
        deliveryFeeSensitivity: VALID_SCALE(get('deliveryFeeSensitivity', '4')),
        movConcern: (get('movConcern', 'High') as SurveyResponse['movConcern']) || 'High',
        whatsappCoordination: (get('whatsappCoordination', 'Yes, weekly') as SurveyResponse['whatsappCoordination']) || 'Yes, weekly',
        sharedCartInterest: VALID_SCALE(get('sharedCartInterest', '4')),
        groupRewardInterest: VALID_SCALE(get('groupRewardInterest', '4')),
        preferredDropZone: get('preferredDropZone', "Men's Hostel Zone"),
        desiredFeatures: get('desiredFeatures', '')
          .split(';')
          .map((s) => s.trim())
          .filter(Boolean),
        openFeedback: get('openFeedback', ''),
      })
    } catch {
      errors.push(`Row ${i + 1} could not be parsed.`)
    }
  }

  return { imported, errors }
}
