const pool = require('../config/db');

const LikePost = async () => {
  const query = `
 CREATE TABLE IF NOT EXISTS like_post (
    id SERIAL PRIMARY KEY,
    post_id INTEGER REFERENCES Engage(id) ON DELETE CASCADE,
    user_name VARCHAR(255), -- In a real app, use user_id
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(post_id, user_name) -- Prevents a user from liking the same post twice
    );
  `;
  try {
    await pool.query(query);
    console.log("✅ Table 'like_post' created successfully.");
  } catch (err) {
    console.error("❌ Error creating 'like_post' table:", err.message);
  } 
};

module.exports = LikePost;
