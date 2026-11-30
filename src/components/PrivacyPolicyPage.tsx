import { ArrowLeft } from 'lucide-react';

interface PrivacyPolicyPageProps {
  onBackHome: () => void;
  onNavigateContact: () => void;
}

const POLICY_SECTIONS = [
  {
    number: '01',
    title: 'Information We Collect',
    body: 'When you place an order or submit an inquiry on HOOK, we collect only the essential details needed to deliver your garments—your full name, phone number, delivery address, and order items.',
  },
  {
    number: '02',
    title: 'bKash, Nagad & Cash on Delivery',
    body: 'For bKash and Nagad payments, we record your sender phone number and Transaction ID (TrxID) strictly for order verification. HOOK never requests or stores your mobile banking PIN, OTP, or password.',
  },
  {
    number: '03',
    title: 'Delivery & Courier Sharing',
    body: 'Your name, contact number, and delivery address are shared solely with our verified local courier partners in Dhaka and nationwide to ensure safe, timely delivery of your parcel.',
  },
  {
    number: '04',
    title: 'Returns & Exchanges',
    body: 'Unworn, unwashed garments with original tags intact may be returned or exchanged for another size within 30 days of delivery. Reach out via our Contact page with your order number to initiate a pickup.',
  },
  {
    number: '05',
    title: 'Data Retention & Inquiries',
    body: 'You may request updates or removal of your order contact records at any time by reaching our Dhaka atelier at atelier@hookclothing.com or +880 1700-000000.',
  },
];

export function PrivacyPolicyPage({
  onBackHome,
  onNavigateContact,
}: PrivacyPolicyPageProps) {
  return (
    <section className="py-10 lg:py-16 bg-white flex-1">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Header & Breadcrumb */}
        <div className="pb-8 border-b border-[#EAE2D7]">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D8CEC1] bg-[#FAF8F5] text-xs font-medium text-[#3E2516] hover:bg-[#3E2516] hover:border-[#3E2516] hover:text-white transition-colors duration-150 mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs text-[#7A5C48] mb-2">
                Client Trust &amp; Store Guidelines
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#23140B]">
                Privacy &amp; Policy
              </h1>
            </div>
            <p className="text-xs text-[#7A5C48]">Effective · November 2026</p>
          </div>
        </div>

        {/* Policy Body */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4">
            <div className="bg-[#FAF8F5] border border-[#EAE2D7] p-6">
              <p className="text-xs text-[#7A5C48] mb-2">Our Commitment</p>
              <h2 className="font-display text-2xl font-semibold text-[#23140B]">
                Transparent, minimal data collection.
              </h2>
              <p className="mt-3 text-sm text-[#5E3D28] leading-relaxed">
                HOOK respects your privacy. We collect only what is required to craft, verify, and
                deliver your white and brown wardrobe essentials.
              </p>
              <button
                type="button"
                onClick={onNavigateContact}
                className="mt-6 w-full py-3 px-5 bg-[#3E2516] text-white text-xs font-medium tracking-wide hover:bg-[#23140B] transition-colors cursor-pointer"
              >
                Ask a Privacy Question
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#EAE2D7] border-t border-b border-[#EAE2D7]">
            {POLICY_SECTIONS.map((item) => (
              <article key={item.number} className="py-6 sm:py-7">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-medium text-[#7A5C48] tabular-nums">
                    {item.number}.
                  </span>
                  <h2 className="font-display text-2xl font-semibold text-[#23140B]">
                    {item.title}
                  </h2>
                </div>
                <p className="mt-2.5 text-[15px] leading-[1.7] text-[#5E3D28] pl-0 sm:pl-7">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
