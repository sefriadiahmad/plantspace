import { Link } from 'react-router-dom'

import { storeConfig } from '../config/store'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { buildWhatsappUrl } from '../utils/whatsapp'

export default function AboutPage({ store = storeConfig }) {
  useDocumentMeta(
    'PlantSpace | Tentang Toko',
    'Informasi toko simulasi PlantSpace, cakupan katalog, jam operasional simulasi, dan kanal konsultasi.',
  )

  const whatsappUrl = store.isWhatsappConfigured
    ? buildWhatsappUrl(
        store.whatsappNumber,
        'Halo PlantSpace, saya ingin berkonsultasi mengenai koleksi tanaman dan perlengkapan berkebun.',
      )
    : null

  return (
    <section className="about-page" aria-labelledby="about-heading">
      <header className="about-page__header">
        <h1 id="about-heading">Tentang PlantSpace</h1>
        <p className="about-page__notice">
          Catatan: PlantSpace adalah proyek katalog simulasi untuk portofolio; seluruh data toko,
          alamat, dan jam operasional berikut bersifat simulasi.
        </p>
      </header>

      <div className="about-page__sections">
        <section aria-labelledby="about-catalog-heading">
          <h2 id="about-catalog-heading">Apa yang Tersedia</h2>
          <p>
            Kami mengkurasi tanaman hias indoor dan outdoor, sukulen, tanaman herbal, pot serta
            planter, hingga media tanam, pupuk, dan perlengkapan berkebun dasar.
          </p>
          <Link to="/catalog">Lihat katalog produk</Link>
        </section>

        <section aria-labelledby="about-hours-heading">
          <h2 id="about-hours-heading">Jam Operasional (Simulasi)</h2>
          <p>Senin – Sabtu: 09.00 – 17.00 WIB</p>
          <p>Lokasi simulasi: Studio Katalog PlantSpace (proyek demonstrasi daring)</p>
        </section>

        <section aria-labelledby="about-contact-heading">
          <h2 id="about-contact-heading">Konsultasi Pemesanan</h2>
          {whatsappUrl ? (
            <a className="cta-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
              Hubungi via WhatsApp
            </a>
          ) : (
            <p>
              Nomor WhatsApp toko belum dikonfigurasi pada environment aplikasi, sehingga tautan
              konsultasi WhatsApp tidak ditampilkan.
            </p>
          )}
        </section>
      </div>
    </section>
  )
}
