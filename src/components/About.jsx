import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-image">
            <div className="about-placeholder">
              <div className="placeholder-icon">👨‍💻</div>
            </div>
          </div>
          
          <div className="about-text">
            <h2 className="about-title">
              SOBRE A <span className="gradient-text"> MOURA DATA ANALYTICS</span>
            </h2>
            
            <p className="about-description">
              Especialistas em transformar dados complexos em soluções práticas e acionáveis. 
              Com expertise em Power BI, engenharia de dados e automação, ajudamos empresas 
              a tomar decisões mais inteligentes e rápidas.
            </p>
            
            <p className="about-description">
              Nossa missão é democratizar o acesso a insights de qualidade, tornando a análise 
              de dados acessível e compreensível para todos os níveis da organização.
            </p>
            
            <div className="about-stats">
              <div className="stat">
                <div className="stat-number gradient-text">50+</div>
                <div className="stat-label">Projetos Realizados</div>
              </div>
              <div className="stat">
                <div className="stat-number gradient-text">30+</div>
                <div className="stat-label">Clientes Satisfeitos</div>
              </div>
              <div className="stat">
                <div className="stat-number gradient-text">100%</div>
                <div className="stat-label">Foco em Resultados</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
