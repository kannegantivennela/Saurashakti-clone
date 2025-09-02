import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';

const Contact = () => {
  const diamondRef = useRef();
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  useEffect(() => {
    gsap.to(diamondRef.current, {
      x: 120,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    });
  }, []);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        alert('Message sent!');
        setForm({ name: '', company: '', email: '', phone: '', service: '', message: '' });
      } else {
        const data = await res.json().catch(() => ({}));
        alert(data?.error || 'Failed to send message');
      }
    } catch (err) {
      alert('Error sending message');
    }
  };

  return (
    <section className="bg-[#ebf6f2] py-16 px-4 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* LEFT SIDE */}
        <div>
          {/* Green Line with Diamond  */}
          <div className="flex items-center mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-32 h-[2px] bg-green-500 relative">
                <div
                  ref={diamondRef}
                  className="absolute -top-[5px] w-2.5 h-2.5 rotate-45 bg-green-500"
                ></div>
              </div>
              <span className="text-sm font-semibold text-green-500">CONTACT US</span>
            </div>
          </div>
          {/* Subheading */}
          <h2 className="text-3xl font-bold text-[#042C2C] mb-4">Get in touch with us</h2>
          {/* Paragraph */}
          <p className="text-sm text-gray-700 mb-6 max-w-md">
            We are finding new ways to bring energy to more people in more ways every day, so that all of us can be a part of the changing energy system. Because powering progress means providing reliable, clean and accessible energy for everyone — today and for generations to come.
          </p>
          {/* Call Support */}
          <h4 className="text-green-600 font-semibold text-lg mb-1">Call Support</h4>
          <p className="text-[#08213D] font-semibold mb-4">+91 98254 38383</p>
          {/* Mail */}
          <h4 className="text-green-600 font-semibold text-lg mb-1">Our Mail Address</h4>
          <p className="text-[#08213D] font-semibold">info@saurashaktienergies.com</p>
        </div>

        {/* FORM */}
        <div className="bg-white p-8 shadow-md rounded-lg">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="border border-gray-300 px-4 py-3 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              />
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={form.company}
                onChange={handleChange}
                className="border border-gray-300 px-4 py-3 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="email"
                name="email"
                placeholder="sample@gmail.com"
                value={form.email}
                onChange={handleChange}
                className="border border-gray-300 px-4 py-3 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone no"
                value={form.phone}
                onChange={handleChange}
                className="border border-gray-300 px-4 py-3 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>

            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              className="border border-gray-300 px-4 py-3 w-full rounded-md text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              <option value="">Choose Service</option>
              <option>HV, EHV and (T&D)</option>
              <option>Energy Audit</option>
              <option>PV Energy</option>
            </select>

            <textarea
              name="message"
              placeholder="Text Here..."
              rows="4"
              value={form.message}
              onChange={handleChange}
              className="border border-gray-300 px-4 py-3 w-full rounded-md text-sm resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            ></textarea>

            {/* UPDATED BUTTON ONLY */}
            <button
              type="submit"
              className="relative group overflow-hidden bg-green-600 text-white font-semibold px-6 py-3 rounded-full transition-all duration-[1000ms]"
            >
              <span className="absolute top-0 left-0 w-full h-1/2 bg-[#001f3f] transform scale-y-0 origin-bottom transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
              <span className="absolute bottom-0 left-0 w-full h-1/2 bg-[#001f3f] transform scale-y-0 origin-top transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
              <span className="relative z-10">Send Us Mail</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
