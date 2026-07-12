import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #ecfdf5 0%, #ffffff 50%, #f0fdfa 100%)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 88,
              height: 88,
              borderRadius: 20,
              background: '#059669',
              color: 'white',
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            IO
          </div>
          <div style={{ display: 'flex', fontSize: 56, fontWeight: 700, color: '#065f46' }}>
            islomoliya<span style={{ color: '#94a3b8', fontWeight: 400 }}>.uz</span>
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 30, color: '#334155', maxWidth: 900, textAlign: 'center' }}>
          {"O'zbekistondagi islomiy moliya mahsulotlarini solishtiring"}
        </div>
      </div>
    ),
    { ...size }
  )
}
