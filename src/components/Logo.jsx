export default function Logo({ width = 500 }) {
  return (
    <svg 
      width={width} 
      height={width * 0.3} 
      viewBox="0 0 800 240" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Ícone de dados - Gráfico de barras ascendente */}
      <g className="logo-icon">
        {/* Barras do gráfico */}
        <rect x="20" y="120" width="30" height="80" rx="4" fill="url(#gradient1)" />
        <rect x="60" y="90" width="30" height="110" rx="4" fill="url(#gradient1)" />
        <rect x="100" y="60" width="30" height="140" rx="4" fill="url(#gradient1)" />
        <rect x="140" y="30" width="30" height="170" rx="4" fill="url(#gradient2)" />
        
        {/* Linha de tendência */}
        <path 
          d="M 35 135 L 75 105 L 115 75 L 155 45" 
          stroke="url(#gradient2)" 
          strokeWidth="4" 
          strokeLinecap="round"
          fill="none"
        />
        
        {/* Pontos na linha */}
        <circle cx="35" cy="135" r="6" fill="#fff" stroke="url(#gradient2)" strokeWidth="3" />
        <circle cx="75" cy="105" r="6" fill="#fff" stroke="url(#gradient2)" strokeWidth="3" />
        <circle cx="115" cy="75" r="6" fill="#fff" stroke="url(#gradient2)" strokeWidth="3" />
        <circle cx="155" cy="45" r="8" fill="url(#gradient2)" />
      </g>
      
      {/* Texto MOURA */}
      <text x="200" y="110" fontSize="72" fontWeight="900" fill="#fff" fontFamily="Inter, sans-serif">
        MOURA
      </text>
      
      {/* Texto DATA ANALYTICS */}
      <text x="200" y="165" fontSize="42" fontWeight="600" fill="#fff" fontFamily="Inter, sans-serif">
        DATA ANALYTICS
      </text>
      
      {/* Gradientes */}
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
        
        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
        
        <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
      </defs>
    </svg>
  )
}
