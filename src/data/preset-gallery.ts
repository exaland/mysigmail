import type { Template } from '@/data/templates'

import { useTemplateData } from '@/data/templates'
import { clone } from '@/utils'

export interface GalleryPreset extends Template {
  presetId: string
  title: string
  company: string
  category: string
  feature: 'none' | 'banner' | 'cta' | 'event'
}

type GalleryDefinition = [string, string, string, string, number, string, GalleryPreset['feature']]

const definitions: GalleryDefinition[] = [
  ['Retail Sale Banner', 'Sales Manager', 'Stride Sneakers', 'Sales', 0, '#f2b900', 'banner'],
  ['Language Tutor', 'Language Tutor', 'Fluent Path', 'Education', 8, '#d66c13', 'cta'],
  ['Solutions Consultant', 'Solutions Consultant', 'Pipeline Works', 'Sales', 4, '#192338', 'banner'],
  ['Course Creator', 'Course Creator', 'Skill Studio', 'Education', 1, '#008b79', 'event'],
  ['VP of Revenue', 'VP of Revenue', 'Atlas Systems', 'Sales', 5, '#3080d0', 'cta'],
  ['Admissions Officer', 'Admissions Officer', 'Oak Ridge School', 'Education', 2, '#426b4c', 'cta'],
  ['Growth Marketer', 'Growth Marketer', 'Launch Lane', 'Marketing', 6, '#6339c8', 'cta'],
  ['PhD Candidate', 'PhD Candidate', 'Northfield University', 'Academic & Research', 3, '#4573ad', 'none'],
  ['Content Lead', 'Content Lead', 'Clear Copy', 'Marketing', 7, '#c83b69', 'cta'],
  ['Research Center Director', 'Clinical Director', 'Quiet Harbor Counseling', 'Academic & Research', 4, '#426749', 'cta'],
  ['Performance Marketer', 'Performance Marketer', 'Metric Flow', 'Marketing', 2, '#4d60b5', 'none'],
  ['Postdoctoral Researcher', 'Postdoctoral Researcher', 'Institute of Neuroscience', 'Academic & Research', 7, '#37558d', 'none'],
  ['Lifecycle & Webinar Lead', 'Lifecycle Marketing Lead', 'Launch Lane', 'Marketing', 1, '#e95c20', 'event'],
  ['Chair of Economics', 'Chair of Economics', 'Westbrook University', 'Academic & Research', 6, '#8e2025', 'none'],
  ['Creative Strategist', 'Creative Strategist', 'Signal Ads', 'Marketing', 5, '#7f65b5', 'cta'],
  ['Principal Investigator', 'Principal Investigator', 'Center for Biophysics', 'Academic & Research', 3, '#a54752', 'none'],
  ['Co-founder & CEO', 'Co-founder & CEO', 'Lattice', 'Founder / Executive', 2, '#4165cb', 'none'],
  ['Staff Engineer', 'Staff Engineer', 'Deploy Grid', 'Engineering', 7, '#199165', 'event'],
  ['Managing Partner', 'Managing Partner', 'Cedar Ventures', 'Founder / Executive', 4, '#456b55', 'cta'],
  ['Mobile Lead', 'Head of Mobile Engineering', 'Deploy Grid', 'Engineering', 1, '#24334f', 'none'],
  ['Product Founder', 'Founder & Maker', 'Northstar Apps', 'Founder / Executive', 6, '#3c64b5', 'none'],
  ['Neon CTO', 'CTO', 'Voltframe', 'Engineering', 5, '#8cea39', 'none'],
  ['Brand Systems Designer', 'Brand Systems Designer', 'Studio Grid', 'Design', 0, '#e5692d', 'cta'],
  ['Executive Signature', 'CEO', 'Kauffman & Co.', 'Founder / Executive', 3, '#121827', 'none'],
]

const people = [
  'Tanguy Allard',
  'Lucia Romero',
  'Devon Mercer',
  'Kevin Park',
  'Caleb Foster',
  'Arthur Donovan',
  'Tessa Morales',
  'Daniel Cho',
  'Nora Patel',
  'Nolan Everett',
  'Mason Cooper',
  'Elena Novak',
  'Tessa Morales',
  'Henrik Lindholm',
  'Julian Shaw',
  'Miriam Al-Mansoor',
  'Daniel Rao',
  'Ravi Menon',
  'Henry Walker',
  'Toby Keller',
  'Kira Sato',
  'Deborah H. Jasmin',
  'Jonas Berg',
  'Jennifer J. Kauffman',
]

const { templates } = useTemplateData()

export const galleryPresets: GalleryPreset[] = definitions.map((definition, index) => {
  const [title, job, company, category, templateIndex, color, feature] = definition
  const preset = clone(templates[templateIndex]) as GalleryPreset
  const name = people[index]
  const emailName = name.toLowerCase().replace(/[^a-z\s]/g, '').trim().replace(/\s+/g, '.')

  preset.presetId = `gallery-${index + 1}`
  preset.title = title
  preset.company = company
  preset.category = category
  preset.feature = feature
  preset.tools.options.mainColor = color
  preset.tools.options.secondaryColor = color
  preset.tools.options.avatarShape = index % 3 === 0 ? 'square' : 'round'
  preset.tools.options.avatarSize = 92
  preset.tools.basic = preset.tools.basic.slice(0, 7)

  const values: Record<string, string> = {
    'Avatar': index % 2 === 0 ? '/assets/avatar.png' : '/assets/avatar-2.png',
    'Full Name': name,
    'Job Title': job,
    'Company': company,
    'Website': 'mysigmail.com',
    'Email': `${emailName}@mysigmail.com`,
    'Phone': '+1 123 456 7890',
  }

  preset.tools.basic.forEach((field) => {
    if (values[field.label])
      field.value = values[field.label]
  })

  preset.tools.addons = []
  if (feature === 'banner') {
    preset.tools.addons.push({
      label: 'Banner',
      type: 'banner',
      isNew: false,
      value: { image: '/assets/mysigmail-promo-banner.png', link: 'https://mysigmail.com' },
    })
  }
  if (feature === 'cta' || feature === 'event') {
    preset.tools.addons.push({
      label: 'Call to action',
      type: 'cta',
      isNew: false,
      value: {
        colorBg: color,
        colorText: '#ffffff',
        link: 'https://mysigmail.com',
        text: feature === 'event' ? 'Reserve your spot →' : 'Get in touch →',
        type: 'text',
      },
    })
  }

  return preset
})
