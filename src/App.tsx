import './App.css'

const sections = [
  {
    id: 'overview',
    label: 'Overview',
    emoji: '✨',
    color: '#ff6b6b',
    desc: 'Một trang demo đơn giản để đo hành vi người dùng với Microsoft Clarity.',
  },
  {
    id: 'features',
    label: 'Features',
    emoji: '🚀',
    color: '#f59e0b',
    desc: 'Nhiều thành phần tương tác để Clarity ghi nhận rage click, dead click và scroll depth.',
  },
  {
    id: 'showcase',
    label: 'Showcase',
    emoji: '🎨',
    color: '#10b981',
    desc: 'Mỗi section có màu riêng, hover vào nút để thấy hiệu ứng nổi.',
  },
  {
    id: 'pricing',
    label: 'Pricing',
    emoji: '💰',
    color: '#3b82f6',
    desc: 'Miễn phí — Clarity không giới hạn số lượng session ghi hình.',
  },
  {
    id: 'contact',
    label: 'Contact',
    emoji: '📬',
    color: '#8b5cf6',
    desc: 'Email: demo@ms-clarity.dev',
  },
]

function App() {
  return (
    <>
      <header className="topbar">
        <strong>ms-clarity</strong>
        <nav>
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="section-btn"
              style={{ '--c': s.color } as React.CSSProperties}
            >
              <span aria-hidden="true">{s.emoji}</span>
              {s.label}
            </a>
          ))}
        </nav>
      </header>

      {sections.map((s) => (
        <section key={s.id} id={s.id} style={{ '--c': s.color } as React.CSSProperties}>
          <h2>
            {s.emoji} {s.label}
          </h2>
          <p>{s.desc}</p>
        </section>
      ))}
    </>
  )
}

export default App
