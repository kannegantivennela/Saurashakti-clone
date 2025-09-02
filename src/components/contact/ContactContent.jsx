import React, { useState, useEffect, useRef } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import visitOffice from '../../assets/images/visitouroffice.jpg';
import callUs from '../../assets/images/callus.jpg';
import mailUs from '../../assets/images/mailusat.jpg';

const ContactContent = () => {
  // ADDED: form state
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  // EXISTING: UI state/animation
  const [bgImage, setBgImage] = useState(visitOffice);
  const [diamondPos, setDiamondPos] = useState(0);

  const diamondPosRef = useRef(0);
  const dirRef = useRef(1);
  const rafRef = useRef(null);

  useEffect(() => {
    let last = performance.now();
    const speedPercentPerSec = 66.6667;

    const step = (now) => {
      const dt = (now - last) / 1000;
      last = now;

      diamondPosRef.current += dirRef.current * speedPercentPerSec * dt;

      if (diamondPosRef.current >= 100) {
        diamondPosRef.current = 100;
        dirRef.current = -1;
      } else if (diamondPosRef.current <= 0) {
        diamondPosRef.current = 0;
        dirRef.current = 1;
      }

      setDiamondPos(Number(diamondPosRef.current.toFixed(2)));
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleIconActivate = (image) => {
    setBgImage(image);
  };

  // ADDED: change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // ADDED: submit handler (posts to your existing backend)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formType: 'Contact', ...form })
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
    <div className="w-full bg-gradient-to-br from-white to-[#e6f4e9] py-12 px-4">
      <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-10 items-stretch">
        {/* Left Card */}
        <div className="w-full lg:w-[45%] bg-white rounded-xl overflow-hidden shadow-md flex relative min-h-full">
          {/* Mobile Image */}
          <div
            className="w-full h-48 bg-cover bg-center transition-all duration-300 lg:hidden"
            style={{ backgroundImage: `url(${bgImage})` }}
          />
          {/* Desktop Image Section */}
          <div
            className="hidden lg:block w-1/2 h-full bg-cover bg-center transition-all duration-300"
            style={{ backgroundImage: `url(${bgImage})` }}
          />
          {/* Icons */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 flex flex-col justify-center gap-12 z-10">
            <div
              className="bg-green-500 p-3 rounded-lg cursor-pointer hover:scale-105 transition"
              onMouseEnter={() => handleIconActivate(visitOffice)}
              onClick={() => handleIconActivate(visitOffice)}
              onTouchStart={() => handleIconActivate(visitOffice)}
            >
              <FaMapMarkerAlt size={20} color="white" />
            </div>
            <div
              className="bg-green-500 p-3 rounded-lg cursor-pointer hover:scale-105 transition"
              onMouseEnter={() => handleIconActivate(callUs)}
              onClick={() => handleIconActivate(callUs)}
              onTouchStart={() => handleIconActivate(callUs)}
            >
              <FaPhoneAlt size={20} color="white" />
            </div>
            <div
              className="bg-green-500 p-3 rounded-lg cursor-pointer hover:scale-105 transition"
              onMouseEnter={() => handleIconActivate(mailUs)}
              onClick={() => handleIconActivate(mailUs)}
              onTouchStart={() => handleIconActivate(mailUs)}
            >
              <FaEnvelope size={20} color="white" />
            </div>
          </div>
          {/* Info Section */}
          <div className="w-1/2 bg-[#001f3f] text-white p-8 flex flex-col gap-8 text-sm justify-center">
            <div>
              <h4 className="font-bold text-base mb-2">Visit Our Office</h4>
              <p>
                #1-5-9/74, Second Floor, Green Hills Colony, Street No. 8,
                Habsiguda, Hyderabad, Telangana - 500007
              </p>
            </div>
            <div>
              <h4 className="font-bold text-base mb-2">Call Us</h4>
              <p>+91 8008404021</p>
            </div>
            <div>
              <h4 className="font-bold text-base mb-2">Mail Us At</h4>
              <p>info@saurashaktienergies.com</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="w-full lg:w-[55%] border border-gray-300 rounded-xl p-6 bg-white">
          {/* Animated Line with Moving Diamond */}
          <div className="flex items-center gap-3 mb-2">
            <div className="relative w-40 h-[2px] bg-green-600 overflow-visible">
              <div
                className="absolute w-4 h-4 bg-green-600 rotate-45 z-20 shadow-sm"
                style={{
                  left: `${diamondPos}%`,
                  transform: 'translate(-50%, -50%) rotate(45deg)',
                  top: '50%',
                  pointerEvents: 'none'
                }}
              ></div>
            </div>
            <span className="text-green-600 uppercase text-sm font-semibold">Mail Us</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-[#001f3f] mb-6">
            Let’s discuss a project
          </h2>

          {/* Form */}
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
            <div className="flex flex-col">
              <label className="text-sm font-semibold mb-1">Name</label>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="border border-gray-300 p-3 rounded-md focus:outline-none"
                required
              />
            </div>
            <div className="flex flex-col">
              <label className="text-sm font-semibold mb-1">Company Name</label>
              <input
                type="text"
                name="company"
                placeholder="Your company Name"
                value={form.company}
                onChange={handleChange}
                className="border border-gray-300 p-3 rounded-md focus:outline-none"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-sm font-semibold mb-1">E-mail Address</label>
              <input
                type="email"
                name="email"
                placeholder="sample@gmail.com"
                value={form.email}
                onChange={handleChange}
                className="border border-gray-300 p-3 rounded-md focus:outline-none"
                required
              />
            </div>
            <div className="flex flex-col">
              <label className="text-sm font-semibold mb-1">Phone No</label>
              <input
                type="text"
                name="phone"
                placeholder="Phone no"
                value={form.phone}
                onChange={handleChange}
                className="border border-gray-300 p-3 rounded-md focus:outline-none"
              />
            </div>
            <div className="flex flex-col md:col-span-2">
              <label className="text-sm font-semibold mb-1">Service Name</label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className="border border-gray-300 p-3 rounded-md focus:outline-none"
              >
                <option value="">Choose Service</option>
                <option>HV, EV and (T&amp;D)</option>
                <option>PV ENERGY</option>
                <option>ENERGY AUDIT</option>
              </select>
            </div>
            <div className="flex flex-col md:col-span-2">
              <label className="text-sm font-semibold mb-1">Message</label>
              <textarea
                name="message"
                placeholder="Text Here..."
                rows="6"
                value={form.message}
                onChange={handleChange}
                className="border border-gray-300 p-3 rounded-md focus:outline-none"
              ></textarea>
            </div>

            {/* UPDATED BUTTON ONLY */}
            <button
              type="submit"
              className="relative group overflow-hidden bg-green-600 text-white py-3 px-6 rounded-full w-fit transition-all duration-[1000ms] md:col-span-2"
            >
              <span className="absolute top-0 left-0 w-full h-1/2 bg-[#001f3f] transform scale-y-0 origin-bottom transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
              <span className="absolute bottom-0 left-0 w-full h-1/2 bg-[#001f3f] transform scale-y-0 origin-top transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
              <span className="relative z-10">Send Us Mail</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactContent;
