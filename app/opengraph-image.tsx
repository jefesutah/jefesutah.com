import { ImageResponse } from 'next/og'

export const alt =
  'JEFES Utah LLC develops MailguardAI-247, MissionConnect, and ReFrame as independent projects, and takes custom builds.'

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#17202b',
          color: '#f6f1e8',
          padding: '72px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 16,
              background: '#f3eee6',
              color: '#17202b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 42,
              fontWeight: 650,
              marginRight: 20,
            }}
          >
            J
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 28, letterSpacing: 3 }}>JEFES Utah</div>
            <div style={{ fontSize: 16, letterSpacing: 4, color: '#e7b08a' }}>LLC</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 68, lineHeight: 1.05, letterSpacing: -1 }}>
            Independent projects.
          </div>
          <div style={{ fontSize: 28, lineHeight: 1.35, color: '#d9d0c3', marginTop: 20 }}>
            MailguardAI-247, MissionConnect, and ReFrame. Custom builds when you need one.
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
