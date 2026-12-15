"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { UserX } from "lucide-react";

export default function HapusAkunPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="section-padding bg-white py-16">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-flex items-center gap-1 px-4 py-1 bg-blue-50 text-blue-500 rounded-full text-sm font-semibold mb-4">
                <UserX className="h-4 w-4" />
                Permintaan Hapus Akun
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Hapus Akun BhisaKirim
              </h1>
              <p className="text-lg text-gray-600">
                Panduan mengajukan permintaan penghapusan akun dan data
                pribadi Anda dari BhisaKirim.
              </p>
            </div>
          </AnimatedSection>

          <div className="max-w-4xl mx-auto rounded-2xl bg-gray-50 p-6 shadow-sm md:p-10">
            <div className="prose prose-slate max-w-none text-sm">
              <h2>Cara Mengajukan Penghapusan Akun</h2>
              <br />
              <p>
                Jika Anda ingin menghapus akun BhisaKirim beserta data
                pribadi yang terkait, silakan ajukan permintaan melalui
                salah satu kanal berikut:
              </p>
              <ul className="list-disc ml-6">
                <li>
                  Email ke{" "}
                  <a href="mailto:support@bhisakirim.com">
                    support@bhisakirim.com
                  </a>{" "}
                  dengan subjek <b>&quot;Permintaan Hapus Akun&quot;</b>.
                </li>
                <li>
                  WhatsApp ke <b>+62 821-4132-213</b> dengan pesan
                  &quot;Permintaan Hapus Akun&quot;.
                </li>
              </ul>
              <p>
                Sertakan email atau nomor WhatsApp yang terdaftar pada akun
                BhisaKirim Anda agar tim kami dapat memverifikasi identitas
                dan memproses permintaan dengan benar.
              </p>

              <br />
              <h2>Data yang Akan Dihapus</h2>
              <br />
              <p>Setelah permintaan diverifikasi, kami akan menghapus:</p>
              <ul className="list-disc ml-6">
                <li>Data profil (nama, email, nomor telepon, alamat).</li>
                <li>Foto profil dan dokumen verifikasi (KTP/NPWP) yang diunggah.</li>
                <li>Data rekening bank yang tersimpan di akun Anda.</li>
                <li>Riwayat aktivitas dan preferensi akun lainnya.</li>
              </ul>

              <br />
              <h2>Data yang Tetap Disimpan Sementara</h2>
              <br />
              <p>
                Beberapa data transaksi (seperti riwayat pengiriman,
                pembayaran, dan invoice) dapat tetap kami simpan untuk
                jangka waktu tertentu guna memenuhi kewajiban hukum,
                perpajakan, pencatatan keuangan, atau penyelesaian sengketa
                yang mungkin masih berjalan, sebelum akhirnya turut
                dihapus atau dianonimkan sesuai ketentuan yang berlaku.
              </p>

              <br />
              <h2>Estimasi Waktu Proses</h2>
              <br />
              <p>
                Permintaan penghapusan akun akan diproses maksimal
                <b> 7 (tujuh) hari kerja</b> setelah identitas pemohon
                berhasil diverifikasi. Anda akan menerima konfirmasi
                melalui email atau WhatsApp setelah proses selesai.
              </p>
              <p>
                Perlu diperhatikan bahwa penghapusan akun bersifat
                permanen dan tidak dapat dibatalkan. Saldo aktif, riwayat
                pengiriman, dan data lain yang terkait dengan akun tidak
                dapat dipulihkan setelah proses ini selesai.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
