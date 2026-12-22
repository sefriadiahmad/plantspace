import { useState } from 'react'

import ProductImage from '../common/ProductImage'

export default function ProductGallery({ images = [], name }) {
  const list = Array.isArray(images) ? images.filter(Boolean) : []
  const [selectedIndex, setSelectedIndex] = useState(0)
  const safeIndex = selectedIndex < list.length ? selectedIndex : 0
  const activeImage = list[safeIndex]

  return (
    <div className="product-gallery">
      <div className="product-gallery__main">
        <ProductImage
          key={activeImage ?? 'empty'}
          images={activeImage ? [activeImage] : []}
          alt={name}
          priority
        />
      </div>

      {list.length > 1 ? (
        <div className="product-gallery__thumbs" role="group" aria-label={`Galeri foto ${name}`}>
          {list.map((src, index) => (
            <button
              key={src}
              type="button"
              className="product-gallery__thumb"
              aria-label={`Tampilkan foto ${index + 1} ${name}`}
              aria-pressed={index === safeIndex}
              onClick={() => setSelectedIndex(index)}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
