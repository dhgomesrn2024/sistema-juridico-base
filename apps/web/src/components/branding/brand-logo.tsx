'use client'

import { useState } from 'react'
import { brand } from '@/branding/default/brand'

interface BrandLogoProps {
  size?: 'sm' | 'md'
  showText?: boolean
}

export function BrandLogo({ size = 'md', showText = true }: BrandLogoProps) {
  const [imageError, setImageError] = useState(false)

  const boxSize = size === 'sm' ? 44 : 58
  const textTitle = brand.name
  const textSubtitle = brand.productName !== brand.name ? brand.productName : ''

  return (
    <div className="brand-identity">
      {imageError ? (
        <div className="brand-logo-fallback" style={{ width: boxSize, height: boxSize }}>
          {brand.shortName.slice(0, 1).toUpperCase()}
        </div>
      ) : (
        <img
          src={brand.logoPath}
          alt={brand.name}
          width={boxSize}
          height={boxSize}
          className="brand-logo-image"
          onError={() => setImageError(true)}
        />
      )}

      {showText ? (
        <div>
          <p className="brand-title">{textTitle}</p>
          {textSubtitle ? <p className="brand-subtitle">{textSubtitle}</p> : null}
        </div>
      ) : null}
    </div>
  )
}
