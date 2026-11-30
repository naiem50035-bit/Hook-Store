import { FormEvent, useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';

interface ContactPageProps {
  onBackHome: () => void;
}

export function ContactPage({ onBackHome }: ContactPageProps) {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [topic, setTopic] = useState('Sizing & Fit');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactInfo.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setContactInfo('');
    setTopic('Sizing & Fit');
    setMessage('');
    setSubmitted(false);
  };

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

          <p className="text-xs text-[#7A5C48] mb-2">
            Client Atelier &amp; Direct Support
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#23140B]">
            Contact HOOK
          </h1>
        </div>

        {/* 2-Column Contact Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Studio & Support Info */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[15px] leading-[1.7] text-[#5E3D28]">
              Whether you need guidance on garment sizing, bKash or Nagad order verification, or
              private showroom appointments, our studio team is ready to assist.
            </p>

            <div className="border-t border-[#EAE2D7] divide-y divide-[#EAE2D7]">
              <div className="py-5 flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#6E442B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[#23140B]">Dhaka Flagship Atelier</h2>
                  <p className="mt-1 text-sm text-[#5E3D28]">
                    House 14, Road 6, Banani, Dhaka 1213
                  </p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#6E442B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[#23140B]">Client Care &amp; Orders</h2>
                  <p className="mt-1 text-sm text-[#5E3D28] tabular-nums">+880 1700-000000</p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#6E442B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[#23140B]">Direct Email</h2>
                  <p className="mt-1 text-sm text-[#5E3D28]">atelier@hookclothing.com</p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#6E442B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[#23140B]">Atelier Hours</h2>
                  <p className="mt-1 text-sm text-[#5E3D28]">
                    Saturday – Thursday · 11:00 AM – 8:00 PM BST
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7 bg-[#FAF8F5] border border-[#EAE2D7] p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#3E2516] mx-auto mb-4 stroke-[1.5]" />
                <p className="text-xs text-[#7A5C48] mb-1">Inquiry Received</p>
                <h2 className="font-display text-3xl font-semibold text-[#23140B]">
                  Thank you, {name}
                </h2>
                <p className="mt-3 text-sm text-[#5E3D28] max-w-md mx-auto leading-relaxed">
                  Our client care team has received your note regarding{' '}
                  <strong className="font-medium text-[#23140B]">{topic}</strong> and will reply
                  within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 px-6 py-3 bg-[#3E2516] text-white text-xs font-medium tracking-wide hover:bg-[#23140B] transition-colors cursor-pointer"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#23140B]">
                    Send an Inquiry
                  </h2>
                  <p className="mt-1 text-xs text-[#7A5C48]">
                    We respond to all messages within one business day.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#3E2516] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Amina Rahman"
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8CEC1] text-[#23140B] placeholder:text-[#A8988A] focus:outline-none focus:border-[#3E2516]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-info"
                      className="block text-xs font-medium text-[#3E2516] mb-1.5"
                    >
                      Phone or Email
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="+880 1700-000000"
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8CEC1] text-[#23140B] placeholder:text-[#A8988A] focus:outline-none focus:border-[#3E2516]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium text-[#3E2516] mb-1.5"
                  >
                    Subject
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8CEC1] text-[#23140B] focus:outline-none focus:border-[#3E2516] cursor-pointer"
                  >
                    <option value="Sizing & Fit">Sizing &amp; Fit Guidance</option>
                    <option value="Order & Delivery">Order &amp; Delivery Status</option>
                    <option value="bKash / Nagad Payment">bKash / Nagad Verification</option>
                    <option value="Returns & Exchange">Returns &amp; Exchange</option>
                    <option value="Atelier Appointment">Dhaka Atelier Appointment</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#3E2516] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your question or order number here..."
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#D8CEC1] text-[#23140B] placeholder:text-[#A8988A] focus:outline-none focus:border-[#3E2516] resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#3E2516] text-white text-sm font-medium tracking-wide hover:bg-[#23140B] transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
