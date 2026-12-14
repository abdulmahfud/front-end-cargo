"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { RotateCcw } from "lucide-react";

export default function KebijakanRefundPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="section-padding bg-white py-16">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-flex items-center gap-1 px-4 py-1 bg-blue-50 text-blue-500 rounded-full text-sm font-semibold mb-4">
                <RotateCcw className="h-4 w-4" />
                Kebijakan Refund
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Kebijakan Refund BhisaKirim
              </h1>
              <p className="text-lg text-gray-600">
                Harap membaca kebijakan ini dengan saksama untuk memahami
                ketentuan pengembalian dana di BhisaKirim.
              </p>
            </div>
          </AnimatedSection>

          <div className="max-w-4xl mx-auto rounded-2xl bg-gray-50 p-6 shadow-sm md:p-10">
            <div className="prose prose-slate max-w-none text-sm">
              <h2>Ketentuan Umum</h2>
              <br />
              <p>
                BhisaKirim berkomitmen untuk memberikan layanan pengiriman
                yang aman dan transparan bagi seluruh pengguna. Kebijakan
                Refund ini mengatur ketentuan pengembalian dana atas transaksi
                yang dilakukan melalui platform BhisaKirim.
              </p>
              <p>
                Dengan menggunakan layanan BhisaKirim, pengguna dianggap telah
                membaca, memahami, dan menyetujui Kebijakan Refund ini.
              </p>

              <br />
              <h2>Kondisi yang Memenuhi Syarat Refund</h2>
              <br />
              <p>Pengguna dapat mengajukan refund apabila:</p>
              <ul className="list-disc ml-6">
                <li>Paket hilang dan tidak dapat ditemukan oleh pihak ekspedisi.</li>
                <li>
                  Paket mengalami kerusakan yang terbukti terjadi selama
                  proses pengiriman.
                </li>
                <li>
                  Pesanan dibatalkan sebelum paket diproses atau diserahkan ke
                  pihak ekspedisi.
                </li>
                <li>
                  Terjadi kesalahan sistem yang mengakibatkan duplikasi
                  transaksi atau kelebihan pembayaran.
                </li>
                <li>
                  Layanan tidak dapat diproses akibat kesalahan dari pihak
                  BhisaKirim.
                </li>
              </ul>

              <br />
              <h2>Kondisi yang Tidak Memenuhi Syarat Refund</h2>
              <br />
              <p>Refund tidak dapat diproses apabila:</p>
              <ul className="list-disc ml-6">
                <li>
                  Paket telah sampai di tujuan sesuai dengan data pelacakan
                  (tracking).
                </li>
                <li>
                  Keterlambatan pengiriman disebabkan oleh force majeure
                  (bencana alam, kondisi cuaca, atau hal lain di luar kendali
                  BhisaKirim dan pihak ekspedisi).
                </li>
                <li>
                  Kesalahan data pengiriman (alamat, nomor telepon, atau
                  penerima) yang diakibatkan oleh kelalaian pengguna.
                </li>
                <li>
                  Pengguna telah menyetujui dan mengonfirmasi penerimaan
                  paket.
                </li>
                <li>
                  Pengajuan refund dilakukan di luar jangka waktu yang
                  ditentukan.
                </li>
              </ul>

              <br />
              <h2>Prosedur Pengajuan Refund</h2>
              <br />
              <p>Untuk mengajukan refund, pengguna dapat mengikuti langkah berikut:</p>
              <ol className="list-decimal ml-6">
                <li>Menghubungi layanan pengaduan BhisaKirim melalui kanal resmi.</li>
                <li>
                  Menyertakan bukti pendukung, seperti nomor pesanan, nomor
                  resi, dan bukti transaksi.
                </li>
                <li>Menjelaskan alasan pengajuan refund secara jelas dan lengkap.</li>
                <li>
                  Tim BhisaKirim akan melakukan verifikasi terhadap pengajuan
                  yang disampaikan.
                </li>
                <li>
                  Hasil verifikasi akan diinformasikan kepada pengguna melalui
                  kanal komunikasi yang digunakan saat pengajuan.
                </li>
              </ol>
              <p>
                Pengajuan refund yang tidak dilengkapi bukti pendukung yang
                memadai dapat ditolak atau memerlukan waktu verifikasi
                tambahan.
              </p>

              <br />
              <h2>Proses dan Waktu Pengembalian Dana</h2>
              <br />
              <ul className="list-disc ml-6">
                <li>
                  Pengembalian dana hanya diproses setelah pengajuan refund
                  dinyatakan memenuhi syarat melalui proses verifikasi.
                </li>
                <li>
                  Dana akan dikembalikan ke metode pembayaran atau saldo akun
                  yang digunakan saat transaksi, sesuai kebijakan yang
                  berlaku.
                </li>
                <li>
                  Estimasi waktu pengembalian dana adalah 3&ndash;7 hari
                  kerja setelah pengajuan disetujui.
                </li>
                <li>
                  Waktu pengembalian dana dapat berbeda tergantung pada metode
                  pembayaran dan kebijakan pihak ketiga terkait (bank/penyedia
                  pembayaran).
                </li>
                <li>
                  BhisaKirim tidak bertanggung jawab atas keterlambatan yang
                  disebabkan oleh pihak ketiga di luar kendali kami.
                </li>
              </ul>

              <br />
              <h2>Metode Pengembalian Dana</h2>
              <br />
              <ul className="list-disc ml-6">
                <li>Pengembalian ke saldo akun BhisaKirim (wallet), atau</li>
                <li>
                  Pengembalian ke rekening/metode pembayaran asal sesuai
                  dengan kebijakan dan ketentuan yang berlaku.
                </li>
              </ul>

              <br />
              <h2>Penyalahgunaan Kebijakan Refund</h2>
              <br />
              <p>
                BhisaKirim berhak menolak pengajuan refund dan/atau membatasi
                akses layanan bagi pengguna yang terbukti menyalahgunakan
                Kebijakan Refund ini, termasuk namun tidak terbatas pada
                pengajuan refund dengan data atau bukti yang tidak benar.
              </p>

              <br />
              <h2>Perubahan Kebijakan</h2>
              <br />
              <p>
                BhisaKirim dapat memperbarui Kebijakan Refund ini dari waktu
                ke waktu. Perubahan akan dipublikasikan melalui situs web atau
                kanal resmi BhisaKirim.
              </p>

              <br />
              <h2>Layanan Pengaduan</h2>
              <br />
              <p>
                Apabila pengguna memiliki pertanyaan atau ingin mengajukan
                refund, pengguna dapat menghubungi kami melalui:
              </p>
              <ul className="list-disc ml-6">
                <li>
                  Email:{" "}
                  <a href="mailto:support@bhisakirim.com">
                    support@bhisakirim.com
                  </a>
                </li>
                <li>WhatsApp: +62 821-4132-213</li>
                <li>
                  Jam Operasional: Senin&ndash;Jumat 08.00&ndash;17.00 WIB,
                  Sabtu&ndash;Minggu &amp; Hari Libur Nasional
                  09.00&ndash;17.00 WIB
                </li>
              </ul>
              <p>
                Komitmen kami adalah memberikan layanan yang aman, transparan,
                dan terpercaya.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
