import { FaChartLine, FaFileInvoiceDollar, FaNetworkWired } from 'react-icons/fa'
import './Portfolio.css'

export default function Portfolio() {
  const projects = [
    {
      icon: <FaChartLine size={32} />,
      title: "Dashboard de Vendas",
      description: "Análise completa de vendas com KPIs, tendências e insights acionáveis",
      tags: ["Power BI", "DAX", "SQL"]
    },
    {
      icon: <FaFileInvoiceDollar size={32} />,
      title: "Controle Financeiro",
      description: "Dashboard executivo para acompanhamento de fluxo de caixa e projeções",
      tags: ["Python", "Excel", "Automação"]
    },
    {
      icon: <FaNetworkWired size={32} />,
      title: "Pipeline de Dados",
      description: "ETL automatizado integrando múltiplas fontes de dados em tempo real",
      tags: ["Azure", "Python", "API"]
    }
  ]

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <h2 className="section-title">
          NOSSO <span className="gradient-text">PORTFÓLIO</span>
        </h2>
        <p className="section-subtitle">
          Projetos que transformam dados em resultados reais
        </p>
        
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div key={index} className="card portfolio-card">
              <div className="portfolio-icon gradient-text">
                {project.icon}
              </div>
              <h3 className="portfolio-title">{project.title}</h3>
              <p className="portfolio-description">{project.description}</p>
              <div className="portfolio-tags">
                {project.tags.map((tag, i) => (
                  <span key={i} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
