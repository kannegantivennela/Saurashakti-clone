import React, { useState } from 'react';
import solarman from '../../assets/images/solarman.jpg';
import whoWeAre from '../../assets/images/who-we-are.jpg';

const ProjectContact = () => {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formType: 'Project', ...form })
      });
      if (res.ok) {
        alert('Message sent!');
        setForm({ name: '', company: '', email: '', phone: '', service: '', message: '' });
      } else {
        const data = await res.json().catch(() => ({}));
        alert(data?.error || 'Failed to send message');
      }
    } catch {
      alert('Error sending message');
    }
  };

  return (
    <section className="py-16 bg-gradient-to-r from-[#ebfbee] via-white to-[#ebfbee]">
      {/* Animated Line with Moving Diamond */}
      <div className="flex justify-center items-center mb-4">
        <div className="relative w-[80px] h-[2px] bg-green-500">
          <div className="absolute w-3 h-3 bg-green-500 rotate-45 animate-diamond-center" />
        </div>
        <p className="text-[#003049] text-xs font-semibold tracking-widest ml-3">
          SEND US EMAIL
        </p>
      </div>

      {/* Heading */}
      <h2 className="text-[#003049] text-3xl font-bold text-center mb-10">
        Let’s discuss a project
      </h2>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row gap-8 items-center">
        {/* Images */}
        <div className="flex gap-4">
          <img
            src={solarman}
            alt="Solarman"
            className="w-[180px] h-[280px] object-cover rounded shadow"
          />
          <img
            src={whoWeAre}
            alt="Who We Are"
            className="w-[180px] h-[280px] object-cover rounded shadow"
          />
        </div>

        {/* Form */}
        <form
          className="flex-1 grid grid-cols-2 gap-4 bg-white p-6 rounded shadow w-full"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="p-2 border rounded text-sm"
            required
          />
          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={form.company}
            onChange={handleChange}
            className="p-2 border rounded text-sm"
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className="p-2 border rounded text-sm"
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="p-2 border rounded text-sm"
          />
          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            className="col-span-2 p-2 border rounded text-sm"
          >
            <option value="">Choose Service</option>
            <option>HV, EHV and (T&amp;D)</option>
            <option>PV Energy</option>
            <option>Energy Audit</option>
          </select>
          <textarea
            name="message"
            rows="4"
            placeholder="Text Here..."
            value={form.message}
            onChange={handleChange}
            className="col-span-2 p-2 border rounded text-sm"
          ></textarea>

          {/* UPDATED BUTTON ONLY */}
          <button
            type="submit"
            className="col-span-2 w-[150px] mx-auto relative group overflow-hidden bg-[#6DBF58] text-white font-semibold py-2 rounded transition-all duration-[1000ms]"
          >
            <span className="absolute top-0 left-0 w-full h-1/2 bg-[#003049] transform scale-y-0 origin-bottom transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
            <span className="absolute bottom-0 left-0 w-full h-1/2 bg-[#003049] transform scale-y-0 origin-top transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
            <span className="relative z-10">Send Us Mail</span>
          </button>
        </form>
      </div>

      {/* Styles */}
      <style jsx>{`
        @keyframes moveDiamond {
          0% { left: 0; }
          50% { left: calc(100% - 12px); }
          100% { left: 0; }
        }
        .animate-diamond-center {
          position: absolute;
          top: 50%;
          left: 0;
          transform: translate(-50%, -50%) rotate(45deg);
          animation: moveDiamond 2s infinite ease-in-out;
        }
      `}</style>
    </section>
  );
};

export default ProjectContact;
