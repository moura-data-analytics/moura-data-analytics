// Configuração centralizada do site
// Edite este arquivo para personalizar rapidamente seu site

export const siteConfig = {
  // Informações da Empresa
  company: {
    name: "Moura Data Analytics",
    tagline: "Transformamos dados em decisões inteligentes",
    description: "Engenharia de Dados, Power BI e automação para empresas que querem crescer com inteligência"
  },

  // Contatos
  contact: {
    whatsapp: "5521992575487", // Formato: 55 + DDD + número (sem espaços)
    email: "isabella@mouradataanalytics.com.br",
    linkedin: "https://linkedin.com/company/moura-data-analytics",
    instagram: "https://instagram.com/mouradataanalytics",
    location: "Rio de Janeiro, RJ - Brasil"
  },

  // Estatísticas
  stats: {
    projects: "50+",
    clients: "30+",
    quality: "100%"
  },

  // Serviços
  services: [
    {
      title: "Engenharia de Dados",
      items: [
        "Criação de pipelines (ETL)",
        "Integração com APIs e bancos",
        "Azure / Cloud Solutions",
        "Modelagem dimensional"
      ]
    },
    {
      title: "Power BI & Dashboards",
      items: [
        "Dashboards interativos",
        "Modelagem de dados",
        "Storytelling com dados",
        "KPIs estratégicos"
      ]
    },
    {
      title: "Automação de Relatórios",
      items: [
        "Excel automatizado",
        "Scripts em Python",
        "Redução de tarefas manuais",
        "Processos inteligentes"
      ]
    }
  ],

  // Problemas que você resolve
  problems: [
    {
      question: "Sua empresa perde tempo atualizando Excel manual?",
      solution: "Automatizamos seus relatórios e dashboards para você ganhar horas por semana"
    },
    {
      question: "Seus dados estão espalhados em vários sistemas?",
      solution: "Integramos todas as fontes em uma única visão consolidada e confiável"
    },
    {
      question: "Falta visibilidade para tomar decisões?",
      solution: "Criamos dashboards inteligentes que mostram exatamente o que importa"
    }
  ],

  // Portfólio de Projetos
  projects: [
    {
      title: "Dashboard de Vendas",
      description: "Análise completa de vendas com KPIs, tendências e insights acionáveis",
      tags: ["Power BI", "DAX", "SQL"]
    },
    {
      title: "Controle Financeiro",
      description: "Dashboard executivo para acompanhamento de fluxo de caixa e projeções",
      tags: ["Python", "Excel", "Automação"]
    },
    {
      title: "Pipeline de Dados",
      description: "ETL automatizado integrando múltiplas fontes de dados em tempo real",
      tags: ["Azure", "Python", "API"]
    }
  ],

  // Sobre você/empresa
  about: {
    text1: "Especialistas em transformar dados complexos em soluções práticas e acionáveis. Com expertise em Power BI, engenharia de dados e automação, ajudamos empresas a tomar decisões mais inteligentes e rápidas.",
    text2: "Nossa missão é democratizar o acesso a insights de qualidade, tornando a análise de dados acessível e compreensível para todos os níveis da organização."
  }
}

export default siteConfig
