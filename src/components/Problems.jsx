import { FaExclamationTriangle, FaChartLine, FaLightbulb } from 'react-icons/fa'
import './Problems.css'

export default function Problems() {
  const problems = [
    {
      icon: <FaExclamationTriangle size={32} />,
      question: "Sua empresa perde tempo atualizando Excel manual?",
      solution: "Automatizamos seus relatórios e dashboards para você ganhar horas por semana"
    },
    {
      icon: <FaChartLine size={32} />,
      question: "Seus dados estão espalhados em vários sistemas?",
      solution: "Integramos todas as fontes em uma única visão consolidada e confiável"
    },
    {
      icon: <FaLightbulb size={32} />,
      question: "Falta visibilidade para tomar decisões?",
      solution: "Criamos dashboards inteligentes que mostram exatamente o que importa"
    }
  ]

  return (
    <section id="problems" className="problems">
      <div className="container">
        <h2 className="section-title">
          PROBLEMAS QUE <span className="gradient-text">RESOLVEMOS</span>
        </h2>
        <p className="section-subtitle">
          Identificamos os desafios e entregamos soluções práticas
        </p>
        
        <div className="problems-grid">
          {problems.map((problem, index) => (
            <div key={index} className="problem-card">
              <div className="problem-icon">
                {problem.icon}
              </div>
              <h3 className="problem-question">{problem.question}</h3>
              <div className="problem-arrow">↓</div>
              <p className="problem-solution">
                <strong>Solução:</strong> {problem.solution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
