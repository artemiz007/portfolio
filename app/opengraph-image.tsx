import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { site, flagship } from '@/lib/site'

export const alt =
  'Gokul Nandakumar — brands, products and websites worth looking at. Designer and engineer in Dubai.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Read once at module scope: the file never changes between requests.
const display = await readFile(join(process.cwd(), 'assets/BricolageGrotesque.ttf'))
const text = await readFile(join(process.cwd(), 'assets/Inter.ttf'))

const cells = [
  { key: 'Base', value: 'Dubai, UAE' },
  { key: 'Practice', value: 'Brand · product · web' },
  { key: 'Flagship', value: flagship.name },
]

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#eeece4',
          color: '#14150f',
          padding: '56px 64px',
          fontFamily: 'Inter',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: 20,
            borderBottom: '1px solid #d7d3c7',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 21,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#5d6055',
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontSize: 19,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#2b6a4a',
            }}
          >
            <div style={{ display: 'flex', width: 10, height: 10, borderRadius: 10, background: '#2b6a4a' }} />
            {site.availability}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontFamily: 'Bricolage',
            fontSize: 96,
            lineHeight: 0.94,
            letterSpacing: '-0.042em',
          }}
        >
          {site.headline.map((line) => (
            <div key={line} style={{ display: 'flex' }}>
              {line}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 20,
              lineHeight: 1.5,
              color: '#5d6055',
              marginBottom: 26,
            }}
          >
            Design and web engineering, from the first sketch to the last deploy.
          </div>

          <div style={{ display: 'flex', border: '1px solid #d7d3c7', borderRadius: 12 }}>
            {cells.map((cell, index) => (
              <div
                key={cell.key}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  padding: '16px 20px',
                  borderLeft: index === 0 ? 'none' : '1px solid #d7d3c7',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    fontSize: 15,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#8b8d81',
                  }}
                >
                  {cell.key}
                </div>
                <div style={{ display: 'flex', fontSize: 23, marginTop: 6 }}>{cell.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Bricolage', data: display, style: 'normal', weight: 400 },
        { name: 'Inter', data: text, style: 'normal', weight: 400 },
      ],
    },
  )
}
