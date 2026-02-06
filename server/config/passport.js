const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const { pool } = require('./database');

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback'
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      // Check if user already exists
      const userQuery = await pool.query(
        'SELECT * FROM users WHERE google_id = $1',
        [profile.id]
      );

      if (userQuery.rows.length > 0) {
        // User exists, update last login
        const updateQuery = await pool.query(
          'UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE google_id = $1 RETURNING *',
          [profile.id]
        );
        return done(null, updateQuery.rows[0]);
      } else {
        // Create new user
        const newUserQuery = await pool.query(
          `INSERT INTO users (google_id, email, name, profile_picture) 
           VALUES ($1, $2, $3, $4) RETURNING *`,
          [
            profile.id,
            profile.emails[0].value,
            profile.displayName,
            profile.photos[0]?.value || null
          ]
        );
        return done(null, newUserQuery.rows[0]);
      }
    } catch (err) {
      return done(err, null);
    }
  }
));

// Serialize user for the session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize user from the session
passport.deserializeUser(async (id, done) => {
  try {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    done(null, result.rows[0]);
  } catch (err) {
    done(err, null);
  }
});

module.exports = passport;
