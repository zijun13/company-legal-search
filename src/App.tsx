import './App.css'

type MenuItem = {
  label: string
  active?: boolean
  expanded?: boolean
  icon: JSX.Element
}

type MenuSection = {
  title?: string
  items: MenuItem[]
}

const sections: MenuSection[] = [
  {
    items: [
      {
        label: 'DEV Assistant',
        active: true,
        icon: <BranchIcon />,
      },
      {
        label: 'AI Tech Solution',
        icon: <BoardIcon />,
      },
      {
        label: 'Code Wiki',
        icon: <BookIcon />,
      },
    ],
  },
  {
    title: 'Test Assistant',
    items: [
      {
        label: 'Test Design',
        expanded: true,
        icon: <CalendarIcon />,
      },
      {
        label: 'Standard Test ...',
        icon: <WrenchIcon />,
      },
      {
        label: 'E2E Scenario ...',
        expanded: true,
        icon: <TargetIcon />,
      },
      {
        label: 'Test Execution',
        icon: <FlowIcon />,
      },
    ],
  },
  {
    title: 'DT-IT Knowledge',
    items: [
      {
        label: 'Smart Coach',
        icon: <ChatIcon />,
      },
    ],
  },
]

const knowledgeTags = ['CBP', 'CBP-测试相关知识库', 'IT', 'DT-IT']

const quickGroups = [
  'Regression Template',
  'API Checklist',
  'Scenario Baseline',
  'Smoke Flow',
]

function App() {
  return (
    <div className="dashboard-page">
      <aside className="sidebar">
        <div className="brand-card">
          <div className="brand-mark" aria-hidden="true">
            <span className="brand-mark__dot" />
            <span className="brand-mark__path brand-mark__path--one" />
            <span className="brand-mark__path brand-mark__path--two" />
            <span className="brand-mark__path brand-mark__path--three" />
          </div>
          <div className="brand-copy">
            <h1>VETRA</h1>
            <p>DT &amp; IT AI</p>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Primary">
          {sections.map((section) => (
            <section key={section.title ?? section.items[0].label} className="nav-section">
              {section.title ? <h2>{section.title}</h2> : null}
              <ul>
                {section.items.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      className={item.active ? 'nav-item nav-item--active' : 'nav-item'}
                    >
                      <span className="nav-item__icon">{item.icon}</span>
                      <span className="nav-item__label">{item.label}</span>
                      {item.expanded ? <span className="nav-item__chevron">⌄</span> : null}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>
      </aside>

      <main className="workspace-panel">
        <header className="panel-header">
          <div className="panel-header__icon">
            <ClockIcon />
          </div>
          <div>
            <p className="eyebrow">Assistant Workspace</p>
            <h2>Configuration Panel</h2>
          </div>
        </header>

        <section className="content-card">
          <div className="field-block">
            <label htmlFor="knowledge-base">Knowledge Base</label>
            <div className="tag-input" id="knowledge-base">
              {knowledgeTags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                  <span aria-hidden="true">×</span>
                </span>
              ))}
            </div>
          </div>

          <div className="field-block">
            <div className="field-block__heading">
              <h3>Quick Group</h3>
              <button type="button">Add group</button>
            </div>
            <div className="quick-grid">
              {quickGroups.map((group, index) => (
                <article key={group} className="quick-card">
                  <span className="quick-card__index">0{index + 1}</span>
                  <strong>{group}</strong>
                  <p>Reusable preset for testing and delivery workflows.</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

function IconFrame({ children }: { children: JSX.Element }) {
  return <span className="icon-frame">{children}</span>
}

function BranchIcon() {
  return (
    <IconFrame>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 6a2 2 0 1 0-2 2v8a2 2 0 1 0 2 2h4a4 4 0 0 0 4-4V9.8a2 2 0 1 0-2 0V14a2 2 0 0 1-2 2H7" />
      </svg>
    </IconFrame>
  )
}

function BoardIcon() {
  return (
    <IconFrame>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 5h6v6H5zM13 5h6v4h-6zM13 11h6v8h-6zM5 13h6v6H5z" />
      </svg>
    </IconFrame>
  )
}

function BookIcon() {
  return (
    <IconFrame>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 4h11a2 2 0 0 1 2 2v13H8a2 2 0 0 0-2 2V4Zm2 2v11h9V6H8Zm-2 0v13" />
      </svg>
    </IconFrame>
  )
}

function CalendarIcon() {
  return (
    <IconFrame>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 3v3M17 3v3M4 9h16M5 6h14a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a1 1 0 0 1 1-1Zm3 6h3v3H8Zm5 0h3v3h-3Z" />
      </svg>
    </IconFrame>
  )
}

function WrenchIcon() {
  return (
    <IconFrame>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 6a4 4 0 0 0 4.6 5.5l-7.1 7.1a2 2 0 1 1-2.8-2.8l7.1-7.1A4 4 0 0 0 14 6Z" />
      </svg>
    </IconFrame>
  )
}

function TargetIcon() {
  return (
    <IconFrame>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 4a8 8 0 1 0 8 8M12 8a4 4 0 1 0 4 4M12 2v4M12 18v4M2 12h4M18 12h4" />
      </svg>
    </IconFrame>
  )
}

function FlowIcon() {
  return (
    <IconFrame>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 6h4v4H5zM15 14h4v4h-4zM9 8h3a3 3 0 0 1 3 3v3M9 16H6a2 2 0 0 1-2-2v-4" />
      </svg>
    </IconFrame>
  )
}

function ChatIcon() {
  return (
    <IconFrame>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 17.2V20l3.2-2H18a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H6A3 3 0 0 0 3 7v8a3 3 0 0 0 3 2.2ZM8 10h.01M12 10h.01M16 10h.01" />
      </svg>
    </IconFrame>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 7v5l3 2M21 12a9 9 0 1 1-3-6.7M17 3v4h4" />
    </svg>
  )
}

export default App
