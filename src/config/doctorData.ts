// Master Configuration File
// Update all doctor information, stats, and content here

export interface DoctorData {
  // Basic Information
  name: string;
  degrees: string[];
  photo: string;
  
  // Biography
  biography: string;
  
  // Education
  education: Array<{
    degree: string;
    institution: string;
    year?: string;
  }>;
  
  // Experience
  experience: Array<{
    position: string;
    organization: string;
    duration: string;
    description?: string;
  }>;
  
  // Awards
  awards: Array<{
    title: string;
    year?: string;
    organization?: string;
  }>;
  
  // Statistics
  stats: {
    googleRating: number;
    googleReviews: number;
    yearsOfExperience: number;
    patientsTreated: number;
  };
  
  // Expertise Areas
  expertise: Array<{
    number: string;
    title: string;
    conditions: string[];
  }>;
  
  // Testimonials (from Google Reviews)
  testimonials: Array<{
    name: string;
    rating: number;
    text: string;
    date?: string;
  }>;
  
  // FAQ
  faq: Array<{
    question: string;
    answer: string;
  }>;
  
  // Contact Information
  contact: {
    phone: string;
    phoneE164: string;
    email: string;
    address: string;
    // Used for SEO structured data (see vite.config.ts)
    seo: {
      siteUrl: string;
      streetAddress: string;
      locality: string;
      region: string;
      postalCode: string;
      latitude: number;
      longitude: number;
    };
    workingHours: {
      [key: string]: string; // e.g., "Monday": "10:30 AM - 2:00 PM, 4:00 PM - 9:00 PM"
    };
    appointmentNote: string;
    googleMapsEmbedUrl: string;
    mapsBlurb: string;
  };
  
  // Social Media
  socialMedia: {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
    twitter?: string;
    youtube?: string;
  };
  
  // Why Homeopathy Content
  whyHomeopathy: {
    title: string;
    content: string;
  };
}

export const doctorData: DoctorData = {
  name: "Dr. Neelam Pandey",
  degrees: ["BHMS"],
  photo: "/images/dr-neelam-pandey.jpg", // fallback + og:image; HomeSection serves resized webp variants
  
  biography: "With over 30 years of dedicated practice in homeopathy, Dr. Neelam Pandey has helped thousands of patients achieve better health through natural, holistic treatment approaches. Specializing in chronic conditions and preventive care, the doctor combines traditional homeopathic principles with modern medical understanding.",
  
  education: [
    {
      degree: "BHMS (Bachelor of Homeopathic Medicine and Surgery)",
      institution: "Maharashtra University of Health Sciences",
      year: "1997"
    }
  ],

  experience: [
    {
      position: "Senior Homeopathic Physician",
      organization: "Private Practice",
      duration: "1997 - Present",
      description: "Over 30 years of dedicated homeopathic practice specializing in chronic conditions and holistic wellness"
    }
  ],
  
  awards: [
    {
      title: "Excellence in Homeopathic Practice",
      organization: "[Awarding Body]",
      year: "20XX"
    }
  ],
  
  stats: {
    googleRating: 4.9,
    googleReviews: 19,
    yearsOfExperience: 30,
    patientsTreated: 12000
  },
  
  expertise: [
    {
      number: "01",
      title: "Allergies & Respiratory",
      conditions: ["Asthma", "Sinusitis", "Hay fever", "Chronic cough", "Throat infections"]
    },
    {
      number: "02",
      title: "Skin Disorders",
      conditions: ["Eczema", "Psoriasis", "Acne", "Vitiligo", "Hair loss", "Warts", "Corn", "Melasma", "Hyperpigmentation", "Cracks in palms and soles", "Scleroderma"]
    },
    {
      number: "03",
      title: "Digestive Issues",
      conditions: ["IBS", "Acidity", "GERD", "Constipation", "Liver problems", "Piles", "Fissure", "Fistula"]
    },
    {
      number: "04",
      title: "Joint & Muscle Pain",
      conditions: ["Arthritis", "Back pain", "Sciatica", "Sports injuries"]
    },
    {
      number: "05",
      title: "Mental Wellness",
      conditions: ["Anxiety", "Depression", "Insomnia", "Stress", "Migraine", "Schizophrenia", "Bipolar disorder", "Mood swings", "Emotional imbalance", "Panic attacks", "Phobias", "Social anxiety", "Generalized anxiety disorder", "OCD", "Sleeplessness", "Nightmares", "Sleep disturbances", "PTSD", "Grief", "Burnout", "Nervous breakdown", "Memory problems", "Concentration issues", "Learning difficulties", "Hyperactivity", "Speech disorders", "Tremors", "Nervousness", "Restlessness"]
    },
    {
      number: "06",
      title: "Pediatric Care",
      conditions: ["Growth issues", "ADHD", "Infections", "Behavioral problems", "Tonsillitis", "Adenoid", "Bed wetting", "Thumb sucking", "Nail biting", "Sleep walking", "Night terrors", "Developmental delays", "Autism spectrum disorders", "Stuttering", "Colic", "Teething problems", "Fever", "Ear infections", "Temper tantrums", "School phobia", "Separation anxiety"]
    },
    {
      number: "07",
      title: "Endocrine & Metabolic Disorders",
      conditions: ["Diabetes", "Thyroid disorders", "Autoimmune conditions"]
    },
    {
      number: "08",
      title: "Gynecological & Female Health",
      conditions: ["PMS", "Menorrhagia", "Metrorrhagia", "Fibroid", "Fibroadenoma", "Female disorders"]
    }
  ],
  
  testimonials: [
    {
      name: "Chandraprabha Singh",
      rating: 5,
      text: "I consulted Dr Neelam Pandey for skin allergy and piles treatment, and the results were very good. The doctor is knowledgeable and takes time to understand patient's problem. The treatment was effective and I recovered much faster than expected. Highly recommend.",
      date: "2025"
    },
    {
      name: "CHANDRIKA PATHAI",
      rating: 5,
      text: "I consulted Dr Neelam initially for irregular periods problem but she went to understand with patience actual problem for any kind of health issues. With Dr Neelam I healed by acknowledging other emotional issues which were affecting my sleep pattern and triggering anger. She has given lot of patience for listening and with her deep knowledge I have been able to heal from childhood trauma which were affecting my mental and emotional health.",
      date: "2025"
    },
    {
      name: "Rimple Chhabra",
      rating: 5,
      text: "Hi I went to Dr. Neelam Pandey for my piles problem. I was told by doctors that surgery is the only solution but I wanted to try homeopathy first. Dr. Neelam asked me lot of questions as she wanted to know the root cause rather than focusing only on symptoms. She spent lot of time listening and then gave me 3 doses at 10 minutes interval in her clinic. After 1 month my piles were completely cured. The best thing about her medicines was that it helped in managing my thoughts and emotions as well. I highly recommend her.",
      date: "2025"
    },
    {
      name: "A I",
      rating: 5,
      text: "I had really bad tinnitus that lasted for several months. Tinnitus is considered an incurable condition that can only be managed and not treated. However just a few short sessions with Dr Neelam completely disappeared my tinnitus. She doesn't just focus on the symptoms but also asks about your underlying emotions to comprehensively treat. Would definitely recommend.",
      date: "2024"
    },
    {
      name: "archana vegesna",
      rating: 5,
      text: "My son had multiple health issues like Sinusitis, severe headache, warts on the face, legs, palms etc. He suffered for 3 years though we consulted other homeopathic physicians but there was absolutely no improvement until we did an online video consultation with Dr Neelam. She with her expertise treated my son and there was quick and miraculous recovery. The treatment not only cured the above ailments but also developed my child in terms of behavior - he became more confident and expressive.",
      date: "2024"
    },
    {
      name: "Vegesna Raju",
      rating: 5,
      text: "I have been consulting Dr Neelam Pandey for 20 years. She treated my wife for fibroadenomas in the chest and she got completely cured. Since then we have chosen her as our family physician. Recently she treated my wife for Thyroid problem and allergic Bronchitis. Even though we have moved out of Navi Mumbai, we continue to consult her through Video Call. She is such a relief!",
      date: "2024"
    },
    {
      name: "Shilpa Mehta",
      rating: 5,
      text: "Dr. Neelam is our family doctor for 20 years. She gives time to each patient and is very understanding and dedicated. She has treated several concerns ranging from skin diseases, bronchitis, fear of exams, eczema, irregular periods, fever, cold cough. She's a very trustworthy go-to doctor with quick results and faster healing.",
      date: "2023"
    }
  ],
  
  faq: [
    {
      question: "What is homeopathy?",
      answer: "Homeopathy is a natural system of medicine that uses highly diluted substances to trigger the body's natural healing response. It treats the whole person, not just the symptoms."
    },
    {
      question: "How long does homeopathic treatment take?",
      answer: "Treatment duration varies depending on the condition. Acute conditions may show improvement in days to weeks, while chronic conditions may require several months of treatment."
    },
    {
      question: "Is homeopathy safe?",
      answer: "Yes, homeopathy is extremely safe with no known side effects. It is suitable for people of all ages, including infants, pregnant women, and the elderly."
    },
    {
      question: "Can homeopathy be taken with other medicines?",
      answer: "Homeopathic medicines generally do not interfere with conventional medications. However, it's important to inform your doctor about all medications you're taking."
    },
    {
      question: "Do I need to follow any diet restrictions?",
      answer: "Some homeopathic medicines may require avoiding certain foods like coffee, mint, or strong-smelling substances. Your doctor will provide specific guidance based on your treatment."
    },
    {
      question: "Do I need to book an appointment?",
      answer: "Yes, appointments are compulsory at our clinic. Please call us at 9869 414 304 to book your consultation slot. This helps us manage our time efficiently and ensure you receive the best care."
    }
  ],
  
  contact: {
    phone: "9869 414 304", // display format
    phoneE164: "+919869414304", // tel: links and structured data
    email: "drnmpandey@gmail.com",
    address: "Row House C, Vasundhara CHS, Sector 8, Kharghar, Navi Mumbai",
    seo: {
      siteUrl: "https://drneelampandey.github.io",
      streetAddress: "Row House C, Vasundhara CHS, Sector 8",
      locality: "Kharghar",
      region: "Maharashtra",
      postalCode: "410210",
      latitude: 19.0331124,
      longitude: 73.0684381
    },
    workingHours: {
      "Monday": "10:30 AM - 2:00 PM, 4:00 PM - 9:00 PM",
      "Tuesday": "10:30 AM - 2:00 PM, 4:00 PM - 9:00 PM",
      "Wednesday": "10:30 AM - 2:00 PM, 4:00 PM - 9:00 PM",
      "Thursday": "10:30 AM - 2:00 PM, 4:00 PM - 9:00 PM",
      "Friday": "10:30 AM - 2:00 PM, 4:00 PM - 9:00 PM",
      "Saturday": "9:00 AM - 2:00 PM, 4:00 PM - 9:00 PM",
      "Sunday": "10:00 AM - 1:00 PM"
    },
    appointmentNote: "Appointments are compulsory. Please call ahead to book your consultation slot.",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4233.335887347437!2d73.0684381!3d19.0331124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c3c05fd39daf%3A0x88c1f2560c32704b!2sDr%20Neelam%20Pandey%20Homeopathic%20Physician!5e1!3m2!1sen!2sin!4v1786291849096!5m2!1sen!2sin",
    mapsBlurb: "Visit us at our clinic conveniently located with easy access and parking facilities. Appointments are compulsory, please call ahead to reserve your consultation slot during our working hours."
  },
  
  socialMedia: {
    instagram: "https://instagram.com/doctorhandle",
    facebook: "https://facebook.com/doctorhandle",
    linkedin: "https://linkedin.com/in/doctorhandle",
    twitter: "https://twitter.com/doctorhandle"
  },
  
  whyHomeopathy: {
    title: "Why Choose Homeopathy?",
    content: "Homeopathy offers a gentle, natural approach to healing that treats the root cause of illness rather than just suppressing symptoms. It's safe for all ages, has no side effects, and works in harmony with your body's natural healing processes. Our personalized treatment plans address your unique health needs, promoting long-term wellness and vitality."
  }
};
