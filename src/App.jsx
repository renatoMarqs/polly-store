import { useState, useEffect } from 'react'
import Home from './pages/home/home.jsx'
import Products from './pages/Products/Products.jsx'
import Contact from './pages/Contact/Contact.jsx'
import logoImg from './assets/logo.jpg'
import './App.css'

// Número usado nos botões de contato via WhatsApp
const WHATSAPP_NUMBER = '5598985492556'

function Logo() {
  return (
    <div className="logo">
      <img 
        className="logo-mark" 
        src={logoImg} 
        alt="Polly Sttore Perfumaria" 
      />

      <span className="logo-text"> Polly <em>Sttore</em></span>
    </div>
  )
}

function App() {
    // Controla a página exibida e o estado do menu mobile
    const [page, setPage] = useState('home')
    const [menuOpen, setMenuOpen] = useState(false)

    // Volta ao topo quando troca de página
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }, [page])


    // Navegação entre páginas
    const navigate = (target) => {
        setPage(target)
        setMenuOpen(false)
    }


  const navItems = [
    { key: 'home', label: 'Início' },
    { key: 'products', label: 'Produtos' },
    { key: 'contact', label: 'Contato' },
  ]


  return (
    <div className="app-shell">

    <header className="site-header">
        <div className="container header-inner">

            <button 
                className="logo-btn" 
                onClick={() => navigate('home')}
                aria-label="Ir para o início">
                <Logo />
          </button>

        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`}>
            {navItems.map((item) => (
              <button key={item.key} className={`nav-link ${ page === item.key ? 'is-active' : '' }`}
                onClick={() => navigate(item.key)}
              >
                {item.label}
              </button>
            ))}

            <a
                className="btn btn-primary nav-cta"
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
            >Falar no WhatsApp</a>
        </nav>

            <button
                className="menu-toggle"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Abrir menu"
                aria-expanded={menuOpen}>
                <span />
                <span />
                <span />
            </button>
        </div>
    </header>


    <main>
        {page === 'home' && (<Home onNavigate={navigate} whatsapp={WHATSAPP_NUMBER} />)}

        {page === 'products' && (<Products whatsapp={WHATSAPP_NUMBER} />)}

        {page === 'contact' && (<Contact whatsapp={WHATSAPP_NUMBER} />)}
        </main>


        <footer className="site-footer">
            <div className="container footer-inner">

            <Logo />
            
            <p className="footer-note">
            Site de demonstração —
            Sem carrinho ou banco de dados conectado;
            os pedidos são finalizados via WhatsApp.
            </p>

                <div className="footer-links">
                <a
                    href="https://instagram.com/pollysttoreperfumaria"
                    target="_blank"
                    rel="noreferrer"
                >Instagram</a>

                    <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}`}
                        target="_blank"
                        rel="noreferrer">
                        WhatsApp
                    </a>
                </div>
            </div>
        </footer>
    </div>
  )
}

export default App