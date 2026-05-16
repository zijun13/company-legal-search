import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type CompanyRecord = {
  name: string
  legalPerson: string
  creditCode: string
  registeredCapital: string
  status: string
  foundedAt: string
  address: string
  businessScope: string
}

const companies: CompanyRecord[] = [
  {
    name: '阿里巴巴（中国）有限公司',
    legalPerson: '张勇',
    creditCode: '91330100716105852F',
    registeredCapital: '15298 万美元',
    status: '存续',
    foundedAt: '2007-03-26',
    address: '浙江省杭州市滨江区长河街道网商路699号4号楼5楼508室',
    businessScope: '企业管理咨询、计算机软硬件技术服务、电子商务平台运营。',
  },
  {
    name: '腾讯科技（深圳）有限公司',
    legalPerson: '马化腾',
    creditCode: '91440300708461136T',
    registeredCapital: '200 万美元',
    status: '存续',
    foundedAt: '2000-02-24',
    address: '深圳市南山区高新区科技中一路腾讯大厦35层',
    businessScope: '计算机软件、信息系统软件的开发、销售及相关技术服务。',
  },
  {
    name: '北京百度网讯科技有限公司',
    legalPerson: '梁志祥',
    creditCode: '91110000802100433B',
    registeredCapital: '1342128 万人民币',
    status: '存续',
    foundedAt: '2001-06-05',
    address: '北京市海淀区上地十街10号百度大厦2层',
    businessScope: '互联网信息服务、技术开发、技术咨询、技术转让、技术推广。',
  },
]

function App() {
  const [query, setQuery] = useState('')
  const [searchedName, setSearchedName] = useState('')

  const result = useMemo(() => {
    const keyword = searchedName.trim().toLowerCase()

    if (!keyword) {
      return undefined
    }

    return companies.find((company) => company.name.toLowerCase().includes(keyword))
  }, [searchedName])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSearchedName(query)
  }

  return (
    <main className="lookup-page">
      <section className="hero-card">
        <div className="hero-copy">
          <p className="eyebrow">Enterprise Search</p>
          <h1>公司法人信息查询</h1>
          <p>
            输入公司名称，快速查看企业法人、统一社会信用代码、注册资本和经营状态等关键信息。
          </p>
        </div>

        <form className="search-panel" onSubmit={handleSubmit}>
          <label htmlFor="company-name">公司名称</label>
          <div className="search-row">
            <input
              id="company-name"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="例如：阿里巴巴、腾讯、百度"
              aria-describedby="search-hint"
            />
            <button type="submit">搜索法人信息</button>
          </div>
          <p id="search-hint">当前页面仅使用本地示例数据，不调用第三方企业信息 API。</p>
        </form>
      </section>

      <section className="result-card" aria-live="polite">
        {!searchedName.trim() ? (
          <EmptyState />
        ) : result ? (
          <CompanyResult company={result} />
        ) : (
          <NoResult query={searchedName} />
        )}
      </section>
    </main>
  )
}

function EmptyState() {
  return (
    <div className="empty-state">
      <span className="state-icon" aria-hidden="true">🔎</span>
      <h2>请输入公司名称开始查询</h2>
      <p>支持公司全称或关键词搜索，结果会展示在这里。</p>
    </div>
  )
}

function NoResult({ query }: { query: string }) {
  return (
    <div className="empty-state">
      <span className="state-icon" aria-hidden="true">!</span>
      <h2>未找到 “{query.trim()}” 的示例数据</h2>
      <p>请尝试输入：阿里巴巴、腾讯、百度。</p>
    </div>
  )
}

function CompanyResult({ company }: { company: CompanyRecord }) {
  return (
    <article className="company-result">
      <div className="result-header">
        <div>
          <p className="eyebrow">查询结果</p>
          <h2>{company.name}</h2>
        </div>
        <span className="status-badge">{company.status}</span>
      </div>

      <dl className="info-grid">
        <div>
          <dt>法定代表人</dt>
          <dd>{company.legalPerson}</dd>
        </div>
        <div>
          <dt>统一社会信用代码</dt>
          <dd>{company.creditCode}</dd>
        </div>
        <div>
          <dt>注册资本</dt>
          <dd>{company.registeredCapital}</dd>
        </div>
        <div>
          <dt>成立日期</dt>
          <dd>{company.foundedAt}</dd>
        </div>
        <div className="wide">
          <dt>注册地址</dt>
          <dd>{company.address}</dd>
        </div>
        <div className="wide">
          <dt>经营范围</dt>
          <dd>{company.businessScope}</dd>
        </div>
      </dl>
    </article>
  )
}

export default App
