import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { doctorData } from './src/config/doctorData'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

// "2:00 PM" -> "14:00"
function to24h(t: string): string {
  const m = t.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
  if (!m) throw new Error(`Unparseable time "${t}" in workingHours`)
  let h = parseInt(m[1], 10) % 12
  if (m[3].toUpperCase() === 'PM') h += 12
  return `${String(h).padStart(2, '0')}:${m[2]}`
}

// Builds schema.org JSON-LD from doctorData so hours/address/phone live in ONE place.
function buildJsonLd() {
  const { contact } = doctorData
  const { seo } = contact
  const hours = DAYS.flatMap((day) => {
    const value = contact.workingHours[day]
    if (!value) return []
    return value.split(',').map((range) => {
      const [open, close] = range.split('-')
      return {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: day,
        opens: to24h(open),
        closes: to24h(close),
      }
    })
  })
  return {
    '@context': 'https://schema.org',
    '@type': ['Physician', 'MedicalBusiness'],
    name: `${doctorData.name} Homeopathic Physician`,
    alternateName: doctorData.name,
    url: `${seo.siteUrl}/`,
    image: `${seo.siteUrl}${doctorData.photo}`,
    telephone: contact.phone.replace(/\s/g, ''),
    medicalSpecialty: 'Homeopathy',
    description: `Homeopathic physician (${doctorData.degrees.join(', ')}) in ${seo.locality}, Navi Mumbai with over ${doctorData.stats.yearsOfExperience} years of experience.`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: seo.streetAddress,
      addressLocality: seo.locality,
      addressRegion: seo.region,
      postalCode: seo.postalCode,
      addressCountry: 'IN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: seo.latitude, longitude: seo.longitude },
    areaServed: [seo.locality, 'Navi Mumbai'],
    openingHoursSpecification: hours,
  }
}

function jsonLdPlugin(): Plugin {
  return {
    name: 'inject-json-ld',
    transformIndexHtml: (html) =>
      html.replace(
        '<!--JSON_LD-->',
        `<script type="application/ld+json">${JSON.stringify(buildJsonLd())}</script>`
      ),
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), jsonLdPlugin()],
  // User site (drneelampandey.github.io) is served from the domain root.
  base: process.env.VITE_BASE_PATH || '/',
  build: {
    outDir: 'dist',
  },
})
