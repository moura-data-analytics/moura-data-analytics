import { useState } from 'react'
import { FaWhatsapp, FaEnvelope, FaLinkedin, FaInstagram, FaMapMarkerAlt } from 'react-icons/fa'
import './Contact.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setStatus({ type: '', message: '' })

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus({ 
          type: 'success', 
          message: 'Mensagem enviada com sucesso! Entraremos em contato em breve.' 
        })
        setFormData({ name: '', email: '', message: '' }) // Limpa o formulário
      } else {
        setStatus({ 
          type: 'error', 
          message: data.error || 'Erro ao enviar mensagem. Tente novamente.' 
        })
      }
    } catch (error) {
      setStatus({ 
        type: 'error', 
        message: 'Erro ao enviar mensagem. Verifique sua conexão e tente novamente.' 
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title" style={{color: 'white'}}>
          VAMOS <span className="gradient-text">CONVERSAR?</span>
        </h2>
        <p className="section-subtitle" style={{color: '#CBD5E1'}}>
          Entre em contato e descubra como podemos transformar seus dados
        </p>
        
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">
                <FaWhatsapp size={24} />
              </div>
              <div className="contact-details">
                <h4>WhatsApp</h4>
                <a href="https://wa.me/5521992575487" target="_blank" rel="noopener noreferrer">
                  (21) 99257-5487
                </a>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">
                <FaEnvelope size={24} />
              </div>
              <div className="contact-details">
                <h4>Email</h4>
                <a href="mailto:isabella@mouradataanalytics.com.br">
                  isabella@mouradataanalytics.com.br
                </a>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">
                <FaLinkedin size={24} />
              </div>
              <div className="contact-details">
                <h4>LinkedIn</h4>
                <a href="https://linkedin.com/company/moura-data-analytics" target="_blank" rel="noopener noreferrer">
                  /moura-data-analytics
                </a>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">
                <FaInstagram size={24} />
              </div>
              <div className="contact-details">
                <h4>Instagram</h4>
                <a href="https://instagram.com/mouradataanalytics" target="_blank" rel="noopener noreferrer">
                  @mouradataanalytics
                </a>
              </div>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon">
                <FaMapMarkerAlt size={24} />
              </div>
              <div className="contact-details">
                <h4>Localização</h4>
                <p>Rio de Janeiro, RJ - Brasil</p>
              </div>
            </div>
          </div>
          
          <div className="contact-form">
            <form onSubmit={handleSubmit}>
              {status.message && (
                <div className={`form-message ${status.type}`}>
                  {status.message}
                </div>
              )}
              
              <div className="form-group">
                <label htmlFor="name">Nome</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                  disabled={isLoading}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                  disabled={isLoading}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Mensagem</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary btn-block"
                disabled={isLoading}
              >
                {isLoading ? 'Enviando...' : 'Enviar Mensagem'}
              </button>
            </form>
          </div>
        </div>
      </div>
      
      <div className="footer">
        <div className="container">
          <p>© 2026 Moura Data Analytics. Todos os direitos reservados.</p>
        </div>
      </div>
    </section>
  )
}
