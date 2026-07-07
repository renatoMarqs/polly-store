import { useMemo, useState } from 'react'
import './Products.css'

const CATALOG = [
  {
    id: 'eudora-pulse',
    name: 'Eudora Pulse Intense',
    category: 'Feminino',
    from: 95,
    to: 69.9,
    note: 'Amadeirado floral, para o dia a dia',
  },
  {
    id: 'floratta-suchee',
    name: 'Floratta Rose Suchée',
    category: 'Feminino',
    from: 125,
    to: 175.9,
    note: 'Floral frutado, marca registrada da casa',
  },
  {
    id: 'eudora-velvet',
    name: 'Eudora Velvet',
    category: 'Feminino',
    from: 22,
    to: 89.9,
    note: 'Deo colônia leve para uso diário',
  },
  {
    id: 'egeo-choc',
    name: 'Egeo Chocolate',
    category: 'Feminino',
    from: 160,
    to: 135.9,
    note: 'Gourmand adocicado, ícone da linha Egeo',
  },
  {
    id: 'kiss-me',
    name: 'Imensi Kiss Me',
    category: 'Feminino',
    from: 155,
    to: 130,
    note: 'Floral doce com toque amadeirado',
  },
  {
    id: 'lince-kit',
    name: 'Kit Lince — relógio + colar',
    category: 'Acessórios',
    from: null,
    to: null,
    note: 'Kit presente com embalagem inclusa',
  },
  {
    id: 'body-splash-cuide-se-bem',
    name: 'Body Splash Cuide-se Bem',
    category: 'Body Splash',
    from: 93,
    to: 79.99,
    note: 'Fragrâncias variadas — cereja, beijinho e mais',
  },
  {
    id: 'celebre-sua-forca',
    name: 'Celebre Sua Força',
    category: 'Feminino',
    from: 115,
    to: 80,
    note: 'Floral amadeirado, edição especial',
  },
  {
    id: 'nativa-spa-ameixa',
    name: 'Nativa SPA Ameixa Dourada',
    category: 'Hidratação',
    from: null,
    to: 54.9,
    note: 'Loção + creme, dupla hidratante',
  },
  {
    id: 'la-victorie',
    name: 'La Victorie Intense',
    category: 'Kit presente',
    from: null,
    to: 75.9,
    note: 'Body splash 100ml + sabonete líquido 200ml',
  },
  {
    id: 'pessegura-kit',
    name: 'Pessegura — Kit presente',
    category: 'Kit presente',
    from: null,
    to: 59.9,
    note: 'Cuide-se Bem, kit com 2 itens',
  },
  {
    id: 'egeo-dolce-vanilla',
    name: 'Egeo Dolce & Vanilla',
    category: 'Feminino',
    from: 155,
    to: 119.99,
    note: 'Baunilha adocicada, best-seller da linha',
  },
]

const CATEGORIES = ['Todos', ...new Set(CATALOG.map((p) => p.category))]

function formatPrice(value) {
  if (value == null) return null
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function Products({ whatsapp }) {
  const [activeCategory, setActiveCategory] = useState('Todos')

  const filtered = useMemo(() => {
    if (activeCategory === 'Todos') return CATALOG
    return CATALOG.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  return (
    <section className="products-page">
      <div className="container">
        
        <p className="eyebrow">Catálogo</p>

        <h1 className="products-title">Perfumes, kits e body splashes</h1>

        <p className="products-sub">
          Vitrine de demonstração — os preços e itens abaixo são ilustrativos. Toda
          compra é finalizada por mensagem direta, sem carrinho ou checkout automático.
        </p>

        <div className="filters" role="tablist" aria-label="Filtrar por categoria">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              className={`filter-chip ${activeCategory === cat ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filtered.map((p) => {
            const message = encodeURIComponent(
              `Oi! Vi o "${p.name}" no site e quero saber mais 💛`
            )
            return (
              <article key={p.id} className="product-card">
                <div className="product-art" aria-hidden="true">
                  <span className="product-glyph" />
                </div>
                <span className="product-category">{p.category}</span>
                <h3>{p.name}</h3>
                <p className="product-note">{p.note}</p>

                <div className="product-price">
                  {p.from && (
                    <span className="price-from">{formatPrice(p.from)}</span>
                  )}
                  {p.to && <span className="price-to">{formatPrice(p.to)}</span>}
                </div>

                <a
                  className="btn btn-primary product-cta"
                  href={`https://wa.me/${whatsapp}?text=${message}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Comprar no WhatsApp
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Products
