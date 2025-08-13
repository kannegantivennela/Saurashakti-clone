import React from 'react';

const MapSection = () => {
  return (
    <div style={{
      width: '100%',
      height: '400px',
      marginTop: '40px',
      borderTop: '3px solid #e0e0e0',
      boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
    }}>
      <iframe
        title="Company Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.3560343023376!2d78.53712171487635!3d17.43803358804278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99a089e1842b%3A0xe76f59a7fcd31ec!2sGreen%20Hills%20Colony%2C%20Habsiguda%2C%20Hyderabad%2C%20Telangana%20500007!5e0!3m2!1sen!2sin!4v1693491268820!5m2!1sen!2sin"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
};

export default MapSection;
