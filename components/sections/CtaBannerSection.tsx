"use client";

import { useState } from "react";
import { ChevronRight, CheckCircle2 } from "lucide-react";
import Modal from "@/components/ui/Modal";
import ContactForm from "@/components/forms/ContactForm";

export default function CtaBannerSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSuccess = () => {
    setIsModalOpen(false);
    setToastMessage("Lead submitted successfully. We'll get back to you soon!");
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  return (
    <>
      <section id="contact" className="w-full flex justify-center py-12 px-4">
        <div className=" relative overflow-hidden cta-grad w-full max-w-[85rem] py-8 md:py-16 md:px-12 px-6 bg-universal rounded-xl flex items-center md:justify-between md:flex-row flex-col gap-6">
          {/* Background Circles */}
          <div className="absolute -right-2 -bottom-96 pointer-events-none">
            <div className="relative w-[900px] h-[900px] rounded-full border border-white/5"></div>
            <div className="absolute inset-[180px] rounded-full bg-blue-500/40"></div>
            <div className="absolute inset-[270px] rounded-full bg-blue-400/30"></div>
            <div className="absolute inset-[360px] rounded-full bg-blue-300/20 rounded-full"></div>
          </div>

          <div className=" relative z-10 flex gap-8 md:flex-row flex-col md:items-start items-center">
            {/* Support Headset Icon Box */}
            <div className="w-20 h-20 shrink-0 bg-slate-200/35 rounded-xl p-1">
              <div className="w-full h-full bg-white rounded-xl p-2 flex items-center justify-center">
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 24 24"
                  className="w-full h-full text-universal"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M21 8C22.1046 8 23 8.89543 23 10V14C23 15.1046 22.1046 16 21 16H19.9381C19.446 19.9463 16.0796 23 12 23V21C15.3137 21 18 18.3137 18 15V9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9V16H3C1.89543 16 1 15.1046 1 14V10C1 8.89543 1.89543 8 3 8H4.06189C4.55399 4.05369 7.92038 1 12 1C16.0796 1 19.446 4.05369 19.9381 8H21ZM7.75944 15.7849L8.81958 14.0887C9.74161 14.6662 10.8318 15 12 15C13.1682 15 14.2584 14.6662 15.1804 14.0887L16.2406 15.7849C15.0112 16.5549 13.5576 17 12 17C10.4424 17 8.98882 16.5549 7.75944 15.7849Z" />
                </svg>
              </div>
            </div>

            <div className="md:text-start text-center">
              <h1 className="text-xl md:text-3xl font-semibold text-white">
                Want to Learn More About Our Training Solutions?
              </h1>
              <h4 className="text-base hidden sm:block md:text-lg mt-2 max-w-xl font-medium text-neutral-100">
                Get Expert Guidance for Your Team’s Success!
              </h4>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="cta-button z-20 w-full sm:w-48 py-2 sm:px-4 sm:py-3 mt-4 rounded-lg text-blue-500 bg-white text-xl font-semibold flex items-center justify-center gap-1 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600"
          >
            Contact Us
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Contact Us Modal Dialog */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Contact Us"
        description="Fill out the form below and our team will get back to you shortly."
      >
        <ContactForm
          onSuccess={handleSuccess}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>

      {/* Success Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 bg-gray-900 text-white rounded-xl shadow-2xl border border-gray-800 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}
    </>
  );
}
