-- Nexio Solutions Database Schema
-- PostgreSQL Database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table for authentication and profile
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    google_id VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    profile_picture TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Learning categories
CREATE TABLE learning_categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    icon VARCHAR(50),
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Learning content/modules
CREATE TABLE learning_content (
    id SERIAL PRIMARY KEY,
    category_id INTEGER REFERENCES learning_categories(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    content TEXT NOT NULL,
    difficulty_level VARCHAR(50) CHECK (difficulty_level IN ('beginner', 'intermediate', 'advanced')),
    duration_minutes INTEGER,
    sort_order INTEGER DEFAULT 0,
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User progress tracking
CREATE TABLE user_progress (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    content_id INTEGER REFERENCES learning_content(id) ON DELETE CASCADE,
    status VARCHAR(50) CHECK (status IN ('not_started', 'in_progress', 'completed')) DEFAULT 'not_started',
    progress_percentage INTEGER DEFAULT 0 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    last_accessed TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, content_id)
);

-- Contact form submissions
CREATE TABLE contact_submissions (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    status VARCHAR(50) CHECK (status IN ('new', 'read', 'responded', 'archived')) DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    responded_at TIMESTAMP
);

-- Insert default learning categories
INSERT INTO learning_categories (name, slug, description, icon, sort_order) VALUES
    ('Fundamentals', 'fundamentals', 'Core concepts and foundational knowledge in finance and IT', '📚', 1),
    ('Technicals', 'technicals', 'Technical analysis and advanced methodologies', '⚙️', 2),
    ('Financial Planning', 'financial-planning', 'Comprehensive financial planning strategies', '💰', 3),
    ('Investment Products', 'investment-products', 'Understanding various investment vehicles and products', '📈', 4);

-- Insert sample learning content for Fundamentals
INSERT INTO learning_content (category_id, title, slug, description, content, difficulty_level, duration_minutes, sort_order) VALUES
    (1, 'Introduction to Finance', 'intro-to-finance', 'Learn the basics of personal and corporate finance', 
     'Welcome to the world of finance! This module covers fundamental concepts including assets, liabilities, income, expenses, and the importance of financial literacy.', 
     'beginner', 30, 1),
    (1, 'Basic IT Concepts', 'basic-it-concepts', 'Understanding foundational IT principles', 
     'Explore core IT concepts including hardware, software, networks, and cloud computing fundamentals.', 
     'beginner', 45, 2);

-- Insert sample learning content for Technicals
INSERT INTO learning_content (category_id, title, slug, description, content, difficulty_level, duration_minutes, sort_order) VALUES
    (2, 'Technical Analysis Basics', 'technical-analysis-basics', 'Introduction to chart patterns and indicators', 
     'Learn how to read financial charts, understand trends, and use technical indicators for market analysis.', 
     'intermediate', 60, 1),
    (2, 'Advanced IT Infrastructure', 'advanced-it-infrastructure', 'Deep dive into enterprise IT systems', 
     'Explore complex IT infrastructure including servers, databases, security protocols, and system architecture.', 
     'advanced', 90, 2);

-- Insert sample learning content for Financial Planning
INSERT INTO learning_content (category_id, title, slug, description, content, difficulty_level, duration_minutes, sort_order) VALUES
    (3, 'Budgeting Essentials', 'budgeting-essentials', 'Create and maintain effective budgets', 
     'Master the art of budgeting, tracking expenses, and planning for financial goals.', 
     'beginner', 40, 1),
    (3, 'Retirement Planning', 'retirement-planning', 'Plan for a secure financial future', 
     'Learn about retirement accounts, investment strategies, and long-term financial planning.', 
     'intermediate', 75, 2);

-- Insert sample learning content for Investment Products
INSERT INTO learning_content (category_id, title, slug, description, content, difficulty_level, duration_minutes, sort_order) VALUES
    (4, 'Stocks and Bonds 101', 'stocks-bonds-101', 'Understanding equity and fixed-income securities', 
     'Explore the fundamentals of stocks and bonds, how they work, and their role in investment portfolios.', 
     'beginner', 50, 1),
    (4, 'Mutual Funds and ETFs', 'mutual-funds-etfs', 'Diversification through pooled investments', 
     'Learn about mutual funds, exchange-traded funds, and how to select the right funds for your goals.', 
     'intermediate', 55, 2);

-- Create indexes for better performance
CREATE INDEX idx_users_google_id ON users(google_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_learning_content_category ON learning_content(category_id);
CREATE INDEX idx_learning_content_slug ON learning_content(slug);
CREATE INDEX idx_user_progress_user ON user_progress(user_id);
CREATE INDEX idx_user_progress_content ON user_progress(content_id);
CREATE INDEX idx_contact_submissions_status ON contact_submissions(status);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to users table
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Apply trigger to learning_content table
CREATE TRIGGER update_learning_content_updated_at
    BEFORE UPDATE ON learning_content
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
