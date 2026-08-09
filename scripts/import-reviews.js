/**
 * Google Reviews Importer
 *
 * Copy-paste reviews from Google Business Profile and convert to config format
 *
 * Usage:
 * 1. Copy reviews from your Google Business Profile
 * 2. Paste them in the REVIEWS_DATA object below (or in a reviews.json file)
 * 3. Run: node scripts/import-reviews.js
 * 4. Copy the output and update src/config/doctorData.ts
 */

const reviews = [
  {
    name: "Chandraprabha Singh",
    rating: 5,
    text: "I consulted Dr Neelam Pandey for skin allergy and piles treatment, and the results were very good. The doctor is knowledgeable and takes time to understand patient's problem. The treatment was effective and I recovered much faster than expected. Highly recommend.",
    date: "2025"
  },
  {
    name: "joshi meera",
    rating: 5,
    text: "Excellent... Super",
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
    name: "Sarvesh Pathak",
    rating: 5,
    text: "My daughter had Urticaria and was suffering for 2-3 months. She had severe itching throughout the night. Dr Neelam treated her with homeopathy and she recovered very well.",
    date: "2024"
  },
  {
    name: "A I",
    rating: 5,
    text: "I had really bad tinnitus that lasted for several months. Tinnitus is considered an incurable condition that can only be managed and not treated. However just a few short sessions with Dr Neelam completely disappeared my tinnitus. She doesn't just focus on the symptoms but also asks about your underlying emotions to comprehensively treat. Would definitely recommend.",
    date: "2024"
  },
  {
    name: "Arun Kurhe",
    rating: 5,
    text: "Excellent Care and Effective Treatment!",
    date: "2024"
  },
  {
    name: "archana vegesna",
    rating: 5,
    text: "My son had multiple health issues like Sinusitis, severe headache, warts on the face, legs, palms etc. He suffered for 3 years though we consulted other homeopathic physicians but there was absolutely no improvement until we did an online video consultation with Dr Neelam. She with her expertise treated my son and there was quick and miraculous recovery. The treatment not only cured the above ailments but also developed my child in terms of behavior - he became more confident and expressive.",
    date: "2024"
  },
  {
    name: "Bash Bash",
    rating: 5,
    text: "I would experience major anxiety during my periods and lost control over myself. I also had immense pain during periods and suffered from migraine. I also lacked self confidence. Doctor helped me stabilize myself emotionally and guided me. Now I see a huge improvement in my anxiety levels and better confidence levels. Doctor and the medicines helped me heal completely.",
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
  },
  {
    name: "Tejal Khatau",
    rating: 5,
    text: "Dr Neelam Pandey has been very supportive to me. She has taken care of my health and has been patiently listening to me at every appointment. I am satisfied with the treatment and would like to recommend her.",
    date: "2023"
  },
  {
    name: "SUNKARA SUDHAKER",
    rating: 5,
    text: "Since last one decade, we know Dr Neelam Pandey. She is very good homeopathic doctor. I have a problem of Pharyngitis which got cured by her medicine. She is very dedicated, humble and gives right medication for all health issues. Very much recommended.",
    date: "2023"
  },
  {
    name: "Padmaja Iyer",
    rating: 5,
    text: "My association with Dr Neelam is more than a decade. She consistently updates her knowledge. She hears patiently and understands your problems. I have consulted her for Fibromyalgia (body pain) and also have got relief from disturbing dreams. She knows her subject well and guides patients properly.",
    date: "2023"
  }
];

// Generate TypeScript/JSON output
const output = `testimonials: [
${reviews
  .map(
    (review) => `  {
    name: "${review.name.replace(/"/g, '\\"')}",
    rating: ${review.rating},
    text: "${review.text.replace(/"/g, '\\"').replace(/\n/g, ' ')}",
    date: "${review.date}"
  }`
  )
  .join(",\n")}
]`;

console.log("\n✅ Testimonials ready to copy:\n");
console.log(output);
console.log("\n📋 Instructions:");
console.log("1. Copy the output above");
console.log("2. Open src/config/doctorData.ts");
console.log("3. Replace the testimonials array with the output");
console.log("4. Save the file\n");

// Also write to a JSON file for backup
import fs from 'fs';
fs.writeFileSync(
  './scripts/reviews-output.json',
  JSON.stringify(reviews, null, 2)
);
console.log("💾 Reviews also saved to: scripts/reviews-output.json\n");
