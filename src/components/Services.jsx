import { FaDatabase, FaChartBar, FaCog } from 'react-icons/fa'
import './Services.css'

export default function Services() {
  const services = [
    {
      icon: <FaDatabase size={40} />,
      title: "Engenharia de Dados",
      items: [
        "Criação de pipelines (ETL)",
        "Integração com APIs e bancos",
        "Azure / Cloud Solutions",
        "Modelagem dimensional"
      ]
    },
    {
      icon: <FaChartBar size={40} />,
      title: "Power BI & Dashboards",
      items: [
        "Dashboards interativos",
        "Modelagem de dados",
        "Storytelling com dados",
        "KPIs estratégicos"
      ]
    },
    {
      icon: <FaCog size={40} />,
      title: "Automação de Relatórios",
      items: [
        "Excel automatizado",
        "Scripts em Python",
        "Redução de tarefas manuais",
        "Processos inteligentes"
      ]
    }
  ]

  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">
          NOSSOS <span className="gradient-text">SERVIÇOS</span>
        </h2>
        <p className="section-subtitle">
          Soluções completas em dados para transformar seu negócio
        </p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="card service-card">
              <div className="service-icon gradient-text">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <ul className="service-list">
                {service.items.map((item, i) => (
                  <li key={i}>✓ {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
