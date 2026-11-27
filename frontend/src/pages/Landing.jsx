
import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #0f172a, #03050f, #1e293b)',
        minHeight: '100vh',
        color: '#e8eaf0',
        fontFamily: "'DM Sans', sans-serif",
        overflowX: 'hidden'
      }}
    >
      <div style={{ position: 'relative', zIndex: 2 }}>

        {/* NAV */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1.5rem 3rem',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            background: 'rgba(3,5,15,0.6)',
            backdropFilter: 'blur(20px)',
            position: 'sticky',
            top: 0,
            zIndex: 10
          }}
        >
          <div
            style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 800,
              fontSize: '1.5rem',
              background: 'linear-gradient(90deg,#00f5c4,#7b6ef6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            NexVault
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              onClick={() => navigate('/login')}
              style={{
                padding: '0.5rem 1.25rem',
                borderRadius: 8,
                border: '1px solid rgba(255,255,255,0.08)',
                background: 'transparent',
                color: '#e8eaf0',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.875rem',
                cursor: 'pointer'
              }}
            >
              Log in
            </button>

            <button
              onClick={() => navigate('/register')}
              style={{
                padding: '0.5rem 1.25rem',
                borderRadius: 8,
                background: '#00f5c4',
                border: 'none',
                color: '#03050f',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer'
              }}
            >
              Get Started
            </button>
          </div>
        </nav>

        {/* HERO */}
        <section
          style={{
            minHeight: '90vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '4rem 3rem',
            maxWidth: 1200,
            margin: '0 auto'
          }}
        >
          <div style={{ maxWidth: 600, textAlign: 'center' }}>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(0,245,196,0.08)',
                border: '1px solid rgba(0,245,196,0.2)',
                borderRadius: 100,
                padding: '0.35rem 1rem',
                fontSize: '0.78rem',
                color: '#00f5c4',
                marginBottom: '1.75rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase'
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#00f5c4',
                  display: 'inline-block'
                }}
              />
              Live & Secure Banking
            </div>

            <h1
              style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 'clamp(3rem,7vw,5.5rem)',
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: '-2px',
                marginBottom: '1.25rem'
              }}
            >
              <span
                style={{
                  background: 'linear-gradient(135deg,#00f5c4,#7b6ef6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                NexVault.
              </span>
            </h1>

            <p
              style={{
                fontSize: '1.1rem',
                color: 'rgba(232,234,240,0.65)',
                lineHeight: 1.7,
                maxWidth: 480,
                margin: '0 auto 2.5rem',
                fontWeight: 300
              }}
            >
              NexVault gives you a powerful digital banking experience —
              transfers, real-time balance tracking, and an AI assistant
              ready to help 24/7.
            </p>

            <div
              style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'center',
                flexWrap: 'wrap'
              }}
            >
              <button
                onClick={() => navigate('/register')}
                style={{
                  padding: '0.85rem 2rem',
                  borderRadius: 10,
                  background: '#00f5c4',
                  border: 'none',
                  color: '#03050f',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '1rem',
                  fontWeight: 500,
                  cursor: 'pointer'
                }}
              >
                Open Account
              </button>

              <button
                onClick={() => navigate('/login')}
                style={{
                  padding: '0.85rem 2rem',
                  borderRadius: 10,
                  background: 'transparent',
                  color: '#e8eaf0',
                  border: '1px solid rgba(255,255,255,0.08)',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '1rem',
                  cursor: 'pointer'
                }}
              >
                Log In
              </button>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            padding: '5rem 3rem 6rem'
          }}
        >
          <div
            style={{
              fontSize: '0.78rem',
              color: '#00f5c4',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '1rem'
            }}
          >
            Why NexVault
          </div>

          <h2
            style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: '2.5rem',
              fontWeight: 800,
              letterSpacing: '-1px',
              marginBottom: '3.5rem',
              maxWidth: 500,
              lineHeight: 1.15
            }}
          >
            Everything you need. Nothing you don't.
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.25rem'
            }}
          >
            {[
              [
                '⚡',
                'Instant Transfers',
                'Send money between accounts in real-time with full ledger tracking and idempotent transaction safety.'
              ],
              [
                '🔐',
                'JWT Auth & Security',
                'Token-based authentication with blacklisting on logout. Your session, your control.'
              ],
              [
                '📊',
                'Live Balance',
                'Real-time balance computed from ledger entries. Every debit and credit tracked accurately.'
              ],
              [
                '💳',
                'Razorpay Top-up',
                'Add real money to your account securely via Razorpay. Webhooks auto-credit your balance.'
              ],
              [
                '🤖',
                'AI Assistant',
                'Ask your balance, initiate transfers, or get help — all through a smart in-app chatbot.'
              ],
              [
                '✉️',
                'Email Notifications',
                'Automatic emails on registration and transactions keep you informed at every step.'
              ]
            ].map(([icon, title, desc]) => (
              <div
                key={title}
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 16,
                  padding: '1.75rem',
                  transition: 'border-color 0.3s, transform 0.3s'
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: 'rgba(0,245,196,0.1)',
                    border: '1px solid rgba(0,245,196,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.25rem',
                    fontSize: '1.25rem'
                  }}
                >
                  {icon}
                </div>

                <div
                  style={{
                    fontFamily: 'Syne, sans-serif',
                    fontWeight: 700,
                    fontSize: '1.05rem',
                    marginBottom: '0.5rem'
                  }}
                >
                  {title}
                </div>

                <div
                  style={{
                    fontSize: '0.875rem',
                    color: 'rgba(232,234,240,0.65)',
                    lineHeight: 1.65
                  }}
                >
                  {desc}
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}
