'use client';

import { useState, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ModalPortal } from '@/components/ui/ModalPortal';
import { REVIEWS, type Review } from '@/data/reviews';
import { Playfair_Display } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['italic'],
  weight: ['400', '600'],
  display: 'swap',
});

const FEATURED_REVIEWS: Review[] = REVIEWS.slice(0, 4);

export function FeaturedReviewsSection() {
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const closeReview = useCallback(() => setSelectedReview(null), []);

  return (
    <section className="py-16 md:py-24 bg-white border-b border-[#E5E5E5]">
      <div className="container-wide px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <h2 className="text-black text-3xl md:text-5xl font-extrabold tracking-tight">
              Müşterilerimiz ne{' '}
              <span className={`${playfair.className} italic font-normal text-[#00BF63]`}>
                diyor?
              </span>
            </h2>
            <p className="text-[#666666] max-w-xl mx-auto text-base md:text-lg">
              Google Haritalar&apos;da yayınlanan sürücü yorumları.
            </p>
          </div>

          {/* 4 Featured Prominent Review Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_REVIEWS.map((review) => (
              <div
                key={review.id}
                onClick={() => setSelectedReview(review)}
                className="bg-white border border-black/20 hover:border-black rounded-[10px] p-6 flex flex-col justify-between space-y-5 transition-all duration-300 hover:shadow-xl group cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="border-b border-gray-100 pb-3 space-y-1.5">
                    <div className="flex text-[#00BF63] text-sm">★ ★ ★ ★ ★</div>
                    <div className="text-[11px] font-semibold text-[#00BF63] uppercase tracking-wider block">
                      Google Haritalar yorumu
                    </div>
                  </div>

                  <p className="text-xs md:text-sm text-[#333333] leading-relaxed font-normal italic">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                  {review.photos && review.photos.length > 0 && (
                    <div className="flex items-center gap-3">
                      <div className="relative w-14 h-14 shrink-0 overflow-hidden bg-gray-100">
                        <Image
                          src={review.photos[0]}
                          alt={`${review.name} yorumundaki fotoğraf`}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                        {review.photos.length} fotoğraf
                      </span>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-black group-hover:text-[#00BF63] transition-colors">
                      {review.name}
                    </h3>

                  </div>

                  <span className="text-xs font-bold uppercase tracking-wider text-black group-hover:text-[#00BF63] group-hover:translate-x-1 transition-all flex items-center gap-1">
                    Oku &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/musteri-yorumlari"
              className="inline-flex items-center text-sm font-bold uppercase tracking-wider text-black hover:text-[#00BF63] transition-colors gap-2 border-b-2 border-black pb-1 hover:border-[#00BF63]"
            >
              <span>TÜM MÜŞTERİ YORUMLARINI İNCELE</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Modern Modal Popup for Detailed Review Reading */}
      {selectedReview && (
        <ModalPortal onClose={closeReview}>
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedReview(null)}
        >
          <div
            className="bg-white rounded-[12px] border border-black/30 p-6 md:p-8 max-w-lg w-full shadow-2xl relative space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedReview(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black text-xl font-bold p-2"
              aria-label="Kapat"
            >
              &times;
            </button>

            {/* Header Info */}
            <div className="space-y-2 border-b border-gray-100 pb-4 pr-8">
              <div className="flex text-[#00BF63] text-lg font-bold">★ ★ ★ ★ ★</div>
              <h3 className="text-xl font-extrabold text-black tracking-tight">
                {selectedReview.name}
              </h3>
              <div className="text-xs font-semibold text-[#00BF63] uppercase tracking-wider">
                Google Haritalar yorumu
              </div>
            </div>

            {/* Full Comment */}
            <div className="py-2">
              <p className="text-base text-[#222222] leading-relaxed font-normal italic">
                &ldquo;{selectedReview.fullComment}&rdquo;
              </p>
            </div>
            {selectedReview.photos && selectedReview.photos.length > 0 && (
              <div className="flex gap-3 overflow-x-auto">
                {selectedReview.photos.map((photo) => (
                  <div key={photo} className="relative w-40 shrink-0 aspect-[9/16] overflow-hidden bg-gray-100">
                    <Image src={photo} alt={`${selectedReview.name} yorumundaki fotoğraf`} fill sizes="160px" className="object-cover" />
                  </div>
                ))}
              </div>
            )}

            {/* Bottom Action */}
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                NEON OTO KURTARMA &bull; DEĞERLENDİRME
              </span>
              <button
                type="button"
                onClick={() => setSelectedReview(null)}
                className="bg-black hover:bg-[#00BF63] text-white font-bold text-xs uppercase px-5 py-2.5 transition-colors"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
        </ModalPortal>
      )}
    </section>
  );
}
