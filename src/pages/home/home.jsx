import './home.css'

const notes = [
  {
    tag: 'Nota de abertura',
    title: '100% originais',
    text: 'Todo perfume vendido é original, com procedência garantida — sem imitação, sem contratipo.',
  },
  {
    tag: 'Nota de coração',
    title: 'Embalagem para presente',
    text: 'Cada compra pode virar um presente pronto, com embrulho cuidadoso, sem custo extra.',
  },
  {
    tag: 'Nota de fundo',
    title: 'Envio para todo o Brasil',
    text: 'Compra segura e confiável, com envio rápido — de São Luís para qualquer endereço do país.',
  },
]

const highlights = [
  { label: 'Seguidoras(es)', value: '2.2 mil+' },
  { label: 'Lojas físicas', value: '2' },
  { label: 'Posts de clientes satisfeitos', value: '120+' },
]

function Home({ onNavigate, whatsapp }) {
  return (
    <>
      <section className="hero">
        <div className="hero-mist" aria-hidden="true">
          <span className="bloom bloom-a" />
          <span className="bloom bloom-b" />
          <span className="bloom bloom-c" />
        </div>

        <div className="container hero-inner">
          <p className="eyebrow">Loja de perfumes da Polly · São Luís, MA</p>
          <h1 className="hero-title">
            Encontre sua <em>essência</em>.
            <br />
            Deixe sua marca.
          </h1>
          <p className="hero-sub">
            Perfumaria feminina e masculina com atendimento online e presencial.
            Fragrâncias importadas e nacionais escolhidas a dedo para quem não abre
            mão de qualidade — e de um bom preço.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => onNavigate('products')}>
              Ver catálogo
            </button>
            <a
              className="btn btn-ghost"
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent('Oi! Vim pelo site e quero saber mais sobre os perfumes 💛')}`}
              target="_blank"
              rel="noreferrer"
            >
              Entrar no grupo VIP
            </a>
          </div>

          <dl className="hero-stats">
            {highlights.map((h) => (
              <div key={h.label} className="hero-stat">
                <dt>{h.value}</dt>
                <dd>{h.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="notes-section">
        <div className="container">
          <p className="eyebrow">Por que comprar na Polly Sttore</p>
          <h2 className="section-title">Uma fragrância tem camadas. A gente também.</h2>

          <div className="notes-grid">
            {notes.map((note) => (
              <article key={note.title} className="note-card">
                <span className="note-tag">{note.tag}</span>
                <h3>{note.title}</h3>
                <p>{note.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>


{/* ---------- Seção com prévia das lojas físicas ---------- */}
      <section className="stores-teaser">
        <div className="container stores-teaser-inner">
          <div>
            <p className="eyebrow">Onde nos encontrar</p>
            <h2 className="section-title">Duas lojas em São Luís, prontas para te atender</h2>
            <p className="stores-teaser-text">
              Loja 1 · Rua Isabel Bacelar, Conj. Luiz Bacelar — Gapara
              <br />
              Loja 2 · Rua do Norte, 138 — Centro
            </p>
            <button className="btn btn-ghost" onClick={() => onNavigate('contact')}>
              Ver endereços e horários
            </button>
          </div>
          <div className="stores-badge">
            <span>2x</span>
            <small>lojas físicas + atendimento online</small>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
