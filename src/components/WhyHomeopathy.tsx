import { useState } from 'react';
import { doctorData } from '../config/doctorData';
import { FaChevronDown } from 'react-icons/fa';

const WhyHomeopathy = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="why-homeopathy" className="why-homeopathy-section">
      <div className="section-container">
        <button
          className={`collapsible-title ${isOpen ? 'open' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
        >
          <span className="section-title">{doctorData.whyHomeopathy.title}</span>
          <FaChevronDown className={`collapsible-icon ${isOpen ? 'rotated' : ''}`} />
        </button>
        {isOpen && (
          <p className="why-homeopathy-content">{doctorData.whyHomeopathy.content}</p>
        )}
      </div>
    </section>
  );
};

export default WhyHomeopathy;
