
import React from 'react';
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  HousePlus,
} from "lucide-react";
import Image from 'next/image';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Image
              src="/images/BhisaKirim_3.png"
              alt="Logo"
              width={150}
              height={150}
            />
            <p className="text-gray-600 mb-6 mt-4">
              Layanan pengiriman terpercaya untuk kebutuhan personal dan bisnis
              Anda. Kami membantu Anda mengirim paket dengan mudah, cepat, dan
              aman.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-500 hover:text-blue-500 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-blue-500 transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-blue-500 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-blue-500 transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-blue-500">
              Layanan
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/layanan/reguler"
                  className="text-gray-600 hover:text-blue-500 transition-colors"
                >
                  Pengiriman Paket Reguler
                </a>
              </li>
              <li>
                <a
                  href="/layanan/instan"
                  className="text-gray-600 hover:text-blue-500 transition-colors"
                >
                  Pengiriman Paket Instan
                </a>
              </li>
              <li>
                <a
                  href="/layanan/cargo"
                  className="text-gray-600 hover:text-blue-500 transition-colors"
                >
                  Pengiriman Paket Cargo
                </a>
              </li>
              <li>
                <a
                  href="/layanan/internasional"
                  className="text-gray-600 hover:text-blue-500 transition-colors"
                >
                  Pengiriman Paket Internasional
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-blue-500">
              Perusahaan
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-500 transition-colors"
                >
                  Tentang Kami
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-500 transition-colors"
                >
                  Karir
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 hover:text-blue-500 transition-colors"
                >
                  Partner Bisnis
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  className="text-gray-600 hover:text-blue-500 transition-colors"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  className="text-gray-600 hover:text-blue-500 transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-blue-500">Kontak</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <HousePlus
                  size={20}
                  className="text-blue-500 mr-3 mt-1 flex-shrink-0"
                />
                <span className="text-gray-600">
                PT Nusi Serba Digital
                </span>
              </li>
              <li className="flex items-start">
                <MapPin
                  size={20}
                  className="text-blue-500 mr-3 mt-1 flex-shrink-0"
                />
                <span className="text-gray-600">
                Jl. Tubanan PLTU, Tubanan Kec. Kembang Kabupaten. Jepara, Jawa Tengah 59354
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="text-blue-500 mr-3 flex-shrink-0" />
                <span className="text-gray-600">08214132213</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="text-blue-500 mr-3 flex-shrink-0" />
                <span className="text-gray-600">support@bhisakirim.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} BhisaKirim. All rights
            reserved.
          </p>
          <div className="flex space-x-6">
            <a
              href="/syarat-dan-ketentuan"
              className="text-gray-600 hover:text-blue-500 text-sm transition-colors"
            >
              Syarat & Ketentuan
            </a>
            <a
              href="/kebijakan-privasi"
              className="text-gray-600 hover:text-blue-500 text-sm transition-colors"
            >
              Kebijakan Privasi
            </a>
            <a
              href="/kebijakan-refund"
              className="text-gray-600 hover:text-blue-500 text-sm transition-colors"
            >
              Kebijakan Refund
            </a>
            <a
              href="/hapus-akun"
              className="text-gray-600 hover:text-blue-500 text-sm transition-colors"
            >
              Hapus Akun
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
