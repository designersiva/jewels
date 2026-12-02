import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { generateWhatsAppLink } from '../utils/pricing';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Mail, 
  MessageCircle, 
  Navigation, 
  Send, 
  Check, 
  Train, 
  Car,
  ShieldCheck
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { storeInfo, submitEnquiry } = useStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [purpose, setPurpose] = useState('Store Visit & Trial');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsAppLink = generateWhatsAppLink(
    storeInfo.phone,
    "Namaste New Madras Jewellers, I would like to visit your Dharavi showroom and check today's gold designs."
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    submitEnquiry({
      customerName: name,
      phone,
      email,
      message: `Purpose: ${purpose}. Message: ${message || 'Store visit appointment'}`,
      enquiryType: 'Store Visit Appointment',
      preferredContact: 'WhatsApp',
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF65]">
          Visit Our Showroom
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#173D35] font-serif">
          Contact & Location Details
        </h1>
        <p className="text-xs sm:text-sm text-gray-600">
          Visit New Madras Jewellers in Dharavi, Mumbai. We are open all 7 days for personal consultations, gold purity testing, and custom craftsmanship bookings.
        </p>
      </div>

      {/* Primary Contact Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-md border border-[#D4AF65]/35 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-sm bg-[#173D35] text-[#D4AF65] flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-[#173D35] font-serif">
            Store Address
          </h3>
          <p className="text-xs text-gray-700 leading-relaxed">
            {storeInfo.address},<br />
            {storeInfo.landmark},<br />
            {storeInfo.area}, {storeInfo.city} - {storeInfo.pincode}
          </p>
          <a
            href={storeInfo.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#173D35] font-semibold hover:underline flex items-center gap-1 pt-1"
          >
            <span>Open in Google Maps</span>
            <Navigation className="w-3.5 h-3.5 text-[#D4AF65]" />
          </a>
        </div>

        <div className="bg-white p-6 rounded-md border border-[#D4AF65]/35 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-sm bg-[#173D35] text-[#D4AF65] flex items-center justify-center">
            <Phone className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-[#173D35] font-serif">
            Direct Phone & WhatsApp
          </h3>
          <p className="text-xs text-gray-700 leading-relaxed">
            Call our showroom manager directly for spot gold rates and stock verification:
          </p>
          <div className="pt-1 space-y-1.5">
            <a
              href={`tel:${storeInfo.phone}`}
              className="text-sm font-bold text-[#173D35] block hover:underline font-mono"
            >
              📞 {storeInfo.phone}
            </a>
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="bg-white p-6 rounded-md border border-[#D4AF65]/35 shadow-xs space-y-3">
          <div className="w-10 h-10 rounded-sm bg-[#173D35] text-[#D4AF65] flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-[#173D35] font-serif">
            Store Timings
          </h3>
          <p className="text-xs text-gray-700 leading-relaxed">
            We are proud to serve our community every single day:
          </p>
          <div className="pt-1 text-xs">
            <div className="font-bold text-[#173D35]">
              {storeInfo.openingHours}
            </div>
            <div className="text-gray-500 text-[11px] mt-0.5">
              {storeInfo.workingDays}
            </div>
            <div className="text-emerald-800 text-[11px] font-semibold mt-1">
              • Special extended hours during Akshaya Tritiya & Dhanteras
            </div>
          </div>
        </div>
      </div>

      {/* Map & Transit Guide + Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Interactive Map & Transit (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-md border border-[#D4AF65]/30 overflow-hidden shadow-xs p-4">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <span className="text-xs font-bold text-[#173D35] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#D4AF65]" />
                Showroom Location Map
              </span>
              <a
                href={storeInfo.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#173D35] hover:underline font-semibold"
              >
                Directions →
              </a>
            </div>

            <div className="mt-3 aspect-16/9 rounded-sm overflow-hidden border border-gray-200">
              <iframe
                title="Google Maps Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15082.721245781313!2d72.8465104443141!3d19.043743817454807!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c92b23a7e589%3A0xb366bc040c5f0b50!2sDharavi%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Transit Advice */}
          <div className="bg-[#FAF8F3] p-5 rounded-md border border-[#D4AF65]/30 space-y-3">
            <h4 className="text-xs font-bold text-[#173D35] uppercase tracking-wider flex items-center gap-2">
              <Train className="w-4 h-4 text-[#D4AF65]" />
              How to Reach New Madras Jewellers
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-700">
              <div className="p-3 bg-white rounded-xs border border-gray-200">
                <strong className="block text-[#173D35] mb-0.5">By Train (Central / Harbour):</strong>
                <p className="text-[11px] text-gray-600">
                  Get down at <strong>Matunga</strong> or <strong>Sion</strong> railway stations. Take an auto or bus directly to Jasmine Mill Road (5 mins).
                </p>
              </div>

              <div className="p-3 bg-white rounded-xs border border-gray-200">
                <strong className="block text-[#173D35] mb-0.5">By Train (Western):</strong>
                <p className="text-[11px] text-gray-600">
                  Get down at <strong>Matunga Road</strong> or <strong>Mahim Junction</strong>. 6-8 mins by auto towards Dharavi Bus Depot.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact & Visit Form (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-md border-2 border-[#D4AF65] shadow-md flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF65]">
              Quick Communication
            </span>
            <h3 className="text-xl font-bold text-[#173D35] font-serif mt-1">
              Send a Message to the Store
            </h3>
            <p className="text-xs text-gray-600 mt-1">
              Planning to visit or looking for a specific gold design? Send us a note and we will reply immediately.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs mt-4">
              <div>
                <label className="font-semibold text-gray-700 block mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kulkarni"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">Mobile Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="9892418916"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-xs"
                  />
                </div>
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="name@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-xs"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">Enquiry Subject</label>
                <select
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-xs bg-white"
                >
                  <option value="Store Visit & Trial">Store Visit & Bridal Trial</option>
                  <option value="Today Gold Rate Enquiry">Today's Gold Rate & Making Charges</option>
                  <option value="Old Gold Exchange">Old Gold Exchange & Valuation</option>
                  <option value="Custom Karigar Design">Custom Karigar Order</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-gray-700 block mb-1">Your Message / Specific Jewellery</label>
                <textarea
                  rows={3}
                  placeholder="Tell us what you are looking for..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-xs"
                />
              </div>

              {submitted ? (
                <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xs text-xs font-medium text-center flex items-center justify-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Message sent to New Madras Jewellers! We will reach out shortly.</span>
                </div>
              ) : (
                <button
                  type="submit"
                  className="w-full py-2.5 text-xs font-semibold text-white bg-[#173D35] hover:bg-[#12312a] rounded-xs transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Send className="w-3.5 h-3.5 text-[#D4AF65]" />
                  <span>Submit Store Enquiry</span>
                </button>
              )}
            </form>
          </div>

          <div className="pt-4 border-t border-gray-100 mt-4 text-[11px] text-gray-500 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#D4AF65] shrink-0" />
            <span>We respect your privacy. No marketing spam, guaranteed.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
