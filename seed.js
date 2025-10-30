require('dotenv').config();
const mongoose = require('mongoose');
require('./app_api/models/article');
const Article = mongoose.model('Article');

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    await Article.deleteMany({});
    console.log("🗑 Old articles cleared");

    await Article.create([
      { title: 'Local Team Wins Championship', author: 'Mike Analyst', category: 'Sports', content: 'In a stunning victory...', tags: ['Football', 'Victory'] },
      { title: 'Blockbuster Movie Smashes Records', author: 'Chris Critic', category: 'Entertainment', content: 'The latest superhero film...', tags: ['Movies', 'Hollywood'] }
    ]);
    console.log("🌱 Database seeded with sample articles!");

  } catch (err) {
    console.error("❌ Seeding error:", err);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
})();