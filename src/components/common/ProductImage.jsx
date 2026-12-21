import { useState } from 'react'

export default function ProductImage({ images = [], alt, priority = false }) {
  const [failed, setFailed] = useState(false)
  const src = images[0]

  if (!src || failed) {
    return (
      <span className="product-image product-image--fallback" role="img" aria-label={alt} data-fallback="true">
        Foto belum tersedia
      </span>
    )
  }

  return (
    <img
      className="product-image"
      src={src}
      alt={alt}
      width="400"
      height="300"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
    />
  )
}
