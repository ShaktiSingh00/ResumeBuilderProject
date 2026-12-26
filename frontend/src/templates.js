// columns: 1 or 2 · graphics: has a banner / coloured panel · ats: plain single-column, parses well in recruiter software
export const TEMPLATES = [
  { id: 'classic', name: 'Classic', desc: 'Traditional layout, bold headings', columns: 1, graphics: false, ats: true },
  { id: 'modern', name: 'Modern', desc: 'Accent-coloured name and headings', columns: 1, graphics: false, ats: true },
  { id: 'minimal', name: 'Minimal', desc: 'Centered, clean and simple', columns: 1, graphics: false, ats: true },
  { id: 'executive', name: 'Executive', desc: 'Bold header banner, corporate', columns: 1, graphics: true, ats: false },
  { id: 'sidebar', name: 'Sidebar', desc: 'Two columns with a side panel', columns: 2, graphics: true, ats: false },
  { id: 'bold', name: 'Bold', desc: 'Accent header band, contact on the right', columns: 1, graphics: true, ats: false },
  { id: 'creative', name: 'Creative', desc: 'Soft tinted side panel on the right', columns: 2, graphics: true, ats: false },
  { id: 'elegant', name: 'Elegant', desc: 'Serif type with fine rules', columns: 1, graphics: false, ats: true },
]

// null = the template's own default colour
export const COLORS = [
  { name: 'Default', hex: null },
  { name: 'Charcoal', hex: '#374151' },
  { name: 'Taupe', hex: '#8d7b75' },
  { name: 'Navy', hex: '#1e3a8a' },
  { name: 'Blue', hex: '#2563eb' },
  { name: 'Teal', hex: '#0e7490' },
  { name: 'Green', hex: '#047857' },
  { name: 'Orange', hex: '#c2410c' },
  { name: 'Red', hex: '#b91c1c' },
]
