import React from 'react'

export default function LogoSurgir({ size = 48, variant = 'light' }) {
  const mainColor = variant === 'light' ? '#ffffff' : '#cc0000'
  const accentColor = '#fbc02d' // Amarillo
  
  // Escalamos los tamaños proporcionales al 'size' base
  const titleSize = size
  const subtitleSize = size * 0.28
  
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', gap: '4px' }}>
      
      {/* Parte Superior: SURGIR + Rayos */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span style={{ 
          fontSize: `${titleSize}px`, 
          fontWeight: 900, 
          color: mainColor, 
          letterSpacing: '-1px',
          lineHeight: 1,
          fontFamily: '"Arial Rounded MT Bold", "Nunito", "Segoe UI", sans-serif'
        }}>
          SURGIR
        </span>
        
        {/* Rayos amarillos */}
        <svg width={size * 0.45} height={size * 0.6} viewBox="0 0 24 24" style={{ transform: 'translateY(-2px)' }}>
          <line x1="6" y1="8" x2="18" y2="3" stroke={accentColor} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="2" y1="12" x2="16" y2="12" stroke={accentColor} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="6" y1="16" x2="18" y2="21" stroke={accentColor} strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>
      
      {/* Parte Inferior: Logo Santander + Texto */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingLeft: '4px' }}>
        {/* Llama aproximada de Santander en SVG */}
        <svg width={subtitleSize * 1.5} height={subtitleSize * 1.5} viewBox="0 0 100 100" fill={mainColor}>
          <path d="M42,90 C20,90 10,70 10,50 C10,35 25,25 40,15 C35,30 30,50 42,60 C52,68 65,58 75,45 C82,58 80,80 65,90 C58,95 50,95 42,90 Z" />
          <circle cx="68" cy="28" r="14" />
        </svg>
        <span style={{ 
          fontSize: `${subtitleSize}px`, 
          fontWeight: 400, 
          color: mainColor, 
          letterSpacing: '0.2px',
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }}>
          Santander Microfinanzas
        </span>
      </div>
      
    </div>
  )
}
