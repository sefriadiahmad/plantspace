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
      <div className="about-hero">
        <header className="about-hero__content">
          <h1 id="about-heading">Tentang PlantSpace</h1>
          <p className="about-hero__lead">
            PlantSpace membantu pemula maupun penghobi menemukan tanaman, pot, planter, serta
            perlengkapan berkebun tanpa perlu menanyakan informasi perawatan dasar satu per satu.
          </p>
          <p className="about-page__notice">
            Catatan: PlantSpace adalah proyek katalog simulasi untuk portofolio; seluruh data
            toko, alamat, dan jam operasional berikut bersifat simulasi.
          </p>
        </header>

        <figure className="about-hero__figure">
          <img
            className="about-hero__img"
            src="/images/about-studio.jpg"
            alt="Sudut ruang studio PlantSpace dengan koleksi tanaman hias dalam pot keramik dan terakota"
            width="640"
            height="480"
            loading="eager"
          />
          <figcaption className="about-hero__caption">
            Ilustrasi sudut ruang tanaman indoor yang menjadi inspirasi kurasi PlantSpace.
          </figcaption>
        </figure>
      </div>

      <div className="about-page__layout">
        <div className="about-page__main">
          <section className="about-block" aria-labelledby="about-catalog-heading">
            <h2 id="about-catalog-heading">Apa yang Tersedia di Katalog</h2>
            <p>
              Koleksi terbagi ke dalam tiga kategori utama: Tanaman (indoor, outdoor, sukulen dan
              kaktus, berbunga, serta herbal), Pot &amp; Planter (pot dan planter berbagai bahan),
              serta Perlengkapan Berkebun (media tanam, pupuk, dan alat dasar).
            </p>
            <p>
              Setiap tanaman dilengkapi data tingkat perawatan, kebutuhan cahaya, frekuensi siram,
              penempatan ruang, dan status stok terkini.
            </p>
            <Link className="cta-secondary" to="/catalog">Lihat katalog produk</Link>
          </section>

          <section className="about-block" aria-labelledby="about-order-heading">
            <h2 id="about-order-heading">Cara Pemesanan Simulasi</h2>
            <ol className="about-steps">
              <li>
                <strong>Pesan langsung dari detail produk:</strong> pilih kuantitas sesuai batas stok
                yang tersedia lalu kirim format pesanan ke WhatsApp toko.
              </li>
              <li>
                <strong>Checkout melalui keranjang:</strong> kumpulkan beberapa item di halaman
                keranjang; aplikasi memvalidasi ulang stok dan harga terbaru sebelum mengirim pesan.
              </li>
            </ol>
          </section>
        </div>

        <aside className="about-sidebar" aria-label="Informasi operasional dan konsultasi">
          <section className="about-sidebar__card" aria-labelledby="about-hours-heading">
            <h2 id="about-hours-heading">Jam Operasional (Simulasi)</h2>
            <dl className="about-hours">
              <div>
                <dt>Hari kerja</dt>
                <dd>Senin sampai Sabtu, 09.00 - 17.00 WIB</dd>
              </div>
              <div>
                <dt>Lokasi simulasi</dt>
                <dd>Studio Katalog PlantSpace (proyek demonstrasi daring)</dd>
              </div>
            </dl>
          </section>

          <section className="about-sidebar__card" aria-labelledby="about-contact-heading">
            <h2 id="about-contact-heading">Konsultasi Pemesanan</h2>
            {whatsappUrl ? (
              <>
                <p>Punya pertanyaan tentang kecocokan cahaya atau ketersediaan stok?</p>
                <a className="cta-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                  Hubungi via WhatsApp
                </a>
              </>
            ) : (
              <p>
                Nomor WhatsApp toko belum dikonfigurasi pada environment aplikasi, sehingga tautan
                konsultasi WhatsApp tidak ditampilkan.
              </p>
            )}
          </section>
        </aside>
      </div>
    </section>
  )
}
