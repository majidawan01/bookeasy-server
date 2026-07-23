const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();
const mongoose = require("mongoose");
const Service = require("./src/models/Service");

const img = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;

const services = [
  { name: "Haircut & Styling", description: "Precision cut and styling tailored to you.", price: 800, durationMinutes: 45, image: img(3992863) },
  { name: "Hair Coloring", description: "Full hair color service using premium products.", price: 3500, durationMinutes: 90, image: img(3993320) },
  { name: "Keratin Treatment", description: "Smoothing treatment for frizz-free, silky hair.", price: 5000, durationMinutes: 120, image: img(3993326) },
  { name: "Facial & Skincare", description: "Rejuvenating facial treatment for glowing skin.", price: 2500, durationMinutes: 60, image: img(3992861) },
  { name: "Anti-Aging Treatment", description: "Advanced skincare targeting fine lines and firmness.", price: 4000, durationMinutes: 60, image: img(3992865) },
  { name: "Spa & Massage", description: "Relaxing full-body massage to melt away stress.", price: 3000, durationMinutes: 60, image: img(3992872) },
  { name: "Aromatherapy Session", description: "Calming essential-oil therapy for mind and body.", price: 2800, durationMinutes: 45, image: img(3992866) },
  { name: "Manicure & Pedicure", description: "Complete nail care and grooming service.", price: 1500, durationMinutes: 50, image: img(3997384) },
  { name: "Nail Art & Extensions", description: "Custom nail art with gel extensions.", price: 2200, durationMinutes: 75, image: img(5871831) },
  { name: "Party Makeup", description: "Full glam makeup for events and parties.", price: 4500, durationMinutes: 60, image: img(7446920) },
  { name: "Bridal Makeup", description: "Complete bridal look with trial session included.", price: 15000, durationMinutes: 120, image: img(20309789) },
  { name: "Beard Trim & Shave", description: "Sharp beard shaping with a classic hot-towel shave.", price: 500, durationMinutes: 30, image: img(4625615) },
  { name: "Men's Grooming Package", description: "Haircut, beard, and facial combo for men.", price: 2000, durationMinutes: 75, image: img(7447125) },
  { name: "Skin Consultation", description: "One-on-one consultation to plan your skincare routine.", price: 1000, durationMinutes: 20, image: img(7984914) },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    for (const s of services) {
      const existing = await Service.findOne({ name: s.name });
      if (existing) {
        existing.image = s.image;
        await existing.save();
        console.log(`🔄 Updated image: ${s.name}`);
        continue;
      }
      await Service.create(s);
      console.log(`✅ Added: ${s.name}`);
    }

    console.log("🎉 Seeding complete!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exit(1);
  }
};

seed();