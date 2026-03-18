import { FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import Logo from './Logo'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-text">
          <div className="logo fade-in-up">
            <Logo width={550} />
          </div>
          
          <h2 className="hero-title fade-in-up">
            Transformamos dados em <span className="gradient-text">decisões inteligentes</span>
          </h2>
          
          <p className="hero-description fade-in-up">
            Engenharia de Dados, Power BI e automação para empresas que querem crescer com inteligência
          </p>
        </div>
      </div>
      
      <div className="hero-buttons-wrapper fade-in-up">
        <div className="hero-buttons">
          <a 
            href="https://wa.me/5521992575487" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <FaWhatsapp size={20} />
            Falar no WhatsApp
          </a>
          <a 
            href="#contact" 
            className="btn btn-secondary"
          >
            <FaEnvelope size={18} />
            Solicitar Orçamento
          </a>
        </div>
      </div>
    </section>
  )
}
