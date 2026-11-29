import EnquiryAction from '../../components/ui/EnquiryAction';
/**
 * EVENTRA — Branded 404 Error Page
 *
 * Provides clear navigation back to Home or Services.
 * Styled with Eventra luxury editorial aesthetic matching design tokens.
 */

import { Link } from 'react-router-dom';
import { Home, ArrowRight, MessageCircle } from 'lucide-react';

export default function NotFoundPage() {

  return (
    <div className="bg-[#F8F5F0] py-12 md:py-16 text-center text-[#292B35] flex items-center justify-center">
      <div className="max-w-[1320px] mx-auto px-4 md:px-6">
        <h1 className="font-heading text-3xl sm:text-4xl text-[#20243B] font-normal mt-2 mb-4">
          Page not found
        </h1>
        <p className="text-[#5E5B66] text-sm sm:text-base max-w-lg mx-auto mb-10 leading-relaxed font-normal">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track to planning your extraordinary celebration in Ghaziabad.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B79B73] text-[#20243B] font-semibold text-xs hover:bg-[#C9AF8B] active:scale-95 transition-all shadow-gold"
          >
            <Home size={15} />
            Back to Home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#20243B] text-[#20243B] font-semibold text-xs hover:bg-[#20243B] hover:text-white active:scale-95 transition-all"
          >
            Explore Services
            <ArrowRight size={15} />
          </Link>
          <EnquiryAction className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#B79B73]/40 text-[#20243B] font-semibold text-xs hover:border-[#B79B73] hover:text-[#B79B73] transition-all" />
        </div>
      </div>
    </div>
  );
}
