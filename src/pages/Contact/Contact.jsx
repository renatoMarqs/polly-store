import { useState } from 'react'
import './Contact.css'

const STORES = [
  {
    name: 'Loja 1 · Bacelar-Gapara',
    address: 'Rua Isabel Bacelar, Conj. Luiz Bacelar-Gapara — São Luís, MA',
  },
  {
    name: 'Loja 2 · Centro',
    address: 'Rua do Norte, 138 — Centro, São Luís, MA',
  },
]

function Contact({ whatsapp }) {
  const [form, setForm] = useState({ name: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Demonstração — sem backend conectado, nenhum dado é enviado ou salvo.
    setSent(true)
  }

  return (
    <section className="contact-page">
      <div className="container">
        <p className="eyebrow">Fale com a Polly</p>
        <h1 className="contact-title">Duas lojas, um mesmo cuidado</h1>
        <p className="contact-sub">
          Atendimento online e presencial. Escolha a forma mais fácil pra você.
        </p>

        <div className="contact-grid">
          <div className="stores-list">
            {STORES.map((store) => (
              <article key={store.name} className="store-card">
                <span className="store-pin" aria-hidden="true">
                  📍
                </span>
                <div>
                  <h3>{store.name}</h3>
                  <p>{store.address}</p>
                </div>
              </article>
            ))}

            <a
              className="btn btn-primary contact-whatsapp"
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent('Oi! Vim pelo site da Polly Sttore 💛')}`}
              target="_blank"
              rel="noreferrer"
            >
              Chamar no WhatsApp
            </a>
            <a
              className="btn btn-ghost contact-instagram"
              href="https://instagram.com/pollysttoreperfumaria"
              target="_blank"
              rel="noreferrer"
            >
              @pollysttoreperfumaria
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Prefere deixar uma mensagem?</h2>
            <p className="form-note">
              Formulário de demonstração — sem servidor conectado, sua mensagem não é
              enviada de verdade.
            </p>

            <label htmlFor="name">Nome</label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Como podemos te chamar?"
              required
            />

            <label htmlFor="message">Mensagem</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="Conte o que você procura..."
              required
            />

            <button type="submit" className="btn btn-primary">
              Enviar mensagem
            </button>

            {sent && (
              <p className="form-success" role="status">
                Mensagem "enviada"! (demonstração — nada foi salvo de verdade)
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
