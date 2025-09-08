const { Sequelize } = require('sequelize');

// Load environment variables
require('dotenv').config();

// Create Sequelize instance for PostgreSQL
const sequelize = new Sequelize(
  process.env.DB_NAME || 'planmyplate',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || 'password',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    
    // Connection pool settings
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
    
    // Additional PostgreSQL specific options
    dialectOptions: {
      // SSL configuration for production
      ...(process.env.NODE_ENV === 'production' && {
        ssl: {
          require: true,
          rejectUnauthorized: false
        }
      })
    },
    
    // Define custom operators for JSON queries
    define: {
      // Use snake_case for column names
      underscored: true,
      // Don't delete database entries, just set deletedAt timestamp
      paranoid: false,
      // Don't use camelCase for automatically added attributes
      freezeTableName: true
    }
  }
);

// Test the connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ PostgreSQL connection established successfully');
  } catch (error) {
    console.error('❌ Unable to connect to PostgreSQL database:', error.message);
    process.exit(1);
  }
};

// Initialize database (create tables if they don't exist)
const initDatabase = async () => {
  try {
    // Import all models - they will automatically register with sequelize
    require('../models/User');
    require('../models/Meal');
    
    // Sync all models with database
    await sequelize.sync({ 
      force: process.env.NODE_ENV === 'development' && process.env.RESET_DB === 'true',
      alter: process.env.NODE_ENV === 'development'
    });
    
    console.log('✅ Database models synchronized successfully');
  } catch (error) {
    console.error('❌ Error synchronizing database models:', error.message);
    throw error;
  }
};

// Export the sequelize instance directly for model definitions
module.exports = sequelize;

// Also export other functions
module.exports.sequelize = sequelize;
module.exports.testConnection = testConnection;
module.exports.initDatabase = initDatabase;
