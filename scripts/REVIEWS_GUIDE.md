# Google Reviews Importer Guide

This script helps you update testimonials from Google Business Profile every few months.

## How to Use

### Step 1: Copy Reviews from Google Business Profile
1. Go to your [Google Business Profile](https://business.google.com)
2. Navigate to "Reviews" section
3. Copy the reviews you want (name, rating, review text, date)

### Step 2: Update the Script
Edit `scripts/import-reviews.js` and update the `reviews` array with new reviews.

**Format:**
```javascript
{
  name: "Customer Name",
  rating: 5,
  text: "Full review text here...",
  date: "2025" // or "2024", "2023"
}
```

### Step 3: Run the Script
```bash
node scripts/import-reviews.js
```

This will:
- Output the formatted testimonials array
- Save reviews to `scripts/reviews-output.json` (backup)

### Step 4: Update Config
1. Copy the output from step 3
2. Open `src/config/doctorData.ts`
3. Replace the `testimonials` array with the new output
4. Save and test

## Tips

- **Keep 5-7 best reviews** for visual balance (don't need all reviews)
- **Choose diverse testimonials** covering different health issues
- **Include detailed reviews** - longer, specific reviews are more credible
- **Update every 2-3 months** to keep testimonials fresh
- **Keep recent reviews** at the top

## Example Reviews to Prioritize
- Different health conditions
- Long, detailed stories (show expertise)
- Long-term patients (20+ year testimonials are powerful)
- Emotional/holistic angle (shows comprehensive care)
- Different demographics (families, individuals, different ages)

## Current Reviews (Updated: 2025-08-09)
14 reviews imported from Google Business Profile featuring:
- Skin allergies & piles treatment
- Mental health & emotional healing
- Tinnitus & hearing issues
- Pediatric cases (sinusitis, warts)
- Women's health (periods, fibroadenoma, thyroid)
- 20+ year long-term patients

---

Need help? Just edit the `reviews` array in `import-reviews.js` and run the script!
